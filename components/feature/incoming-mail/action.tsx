"use server";

import { prisma } from "@/lib/prisma";
import { incomingMailDataInclude, MailHeaderSection } from "@/lib/types";
import { incomingMailSchema, IncomingMailSchema } from "@/lib/validation";
import { cache } from "react";

export const getAllIncomingMails = cache(
  async () =>
    await prisma.incomingMail.findMany({
      include: incomingMailDataInclude,
    }),
);

export const incomingMailHeaderSection = cache(
  async (): Promise<MailHeaderSection> => {
    const [completedDispatch, pendingDispatch, allMails] = await Promise.all([
      await prisma.incomingMail.count({
        where: { dispatched: true },
      }),
      await prisma.incomingMail.count({
        where: { dispatched: false },
      }),
      await prisma.incomingMail.count({
        where: { dispatched: false },
      }),
    ]);

    return { completedDispatch, pendingDispatch, allMails };
  },
);

export async function upsertIncomingMail(input: IncomingMailSchema) {
  const {
    id,
    document: {
      dateOnLetter,
      dateReceived,
      fileClassification,
      originatingOrganization,
      subject,
      addressee,
      issue,
      id: documentId,
    },
    receiver,
    sender,
    dispatched,
  } = incomingMailSchema.parse(input);

  if (!id) {
    return await prisma.incomingMail.create({
      data: {
        dispatched: false,
        document: {
          connectOrCreate: {
            where: { id: documentId },
            create: {
              dateOnLetter,
              dateReceived,
              fileClassification,
              subject,
              issue,
              originatingOrganization: {
                connectOrCreate: {
                  where: { id: originatingOrganization.id },
                  create: originatingOrganization,
                },
              },
              addressee: { connect: { id: addressee?.id } },
            },
          },
        },
        receiver: { connect: { id: receiver?.id } },
        sender: { connect: { id: sender?.id } },
      },
    });
  } else {
    return await prisma.incomingMail.update({
      where: { id },
      data: {
        dispatched,
        document: {
          update: {
            where: { id: documentId },
            data: {
              dateOnLetter,
              dateReceived,
              fileClassification,
              subject,
              issue,
              originatingOrganization: {
                connectOrCreate: {
                  where: { id: originatingOrganization.id },
                  create: originatingOrganization,
                },
              },
              addressee: { connect: { id: addressee?.id } },
            },
          },
        },
        receiver: { connect: { id: receiver?.id } },
        sender: { connect: { id: sender?.id } },
      },
    });
  }
}
