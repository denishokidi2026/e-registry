"use server";

import { getServerSession } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";
import { incomingMailDataInclude, MailHeaderSection } from "@/lib/types";
import { incomingMailSchema, IncomingMailSchema } from "@/lib/validation";
import { cache } from "react";

export const getAllIncomingMails = cache(
  async () =>
    await prisma.incomingMail.findMany({
      include: incomingMailDataInclude,
      orderBy: { document: { dateReceived: "desc" } },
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

export async function upsertIncomingMail({
  input,
  mediaId,
}: {
  input: IncomingMailSchema;
  mediaId: string | undefined;
}) {
  const {
    id,
    document: {
      dateOnLetter,
      dateReceived,
      documentFile,
      originatingOrganization,
      subject,
      addressee,
      issue,
      id: documentId,
    },
    // receiver,
    sender,
    dispatched,
  } = incomingMailSchema.parse(input);
  const { session } = await getServerSession();
  if (!session) throw Error("Unauthorized!");

  const receiver = await prisma.client.upsert({
    where: { userId: session.userId },
    create: {
      user: { connect: { id: session.userId } },
      clientType: "RECEIVER",
    },
    update: {},
  });
  return await prisma.incomingMail.upsert({
    where: { id },
    create: {
      dispatched: false,
      document: {
        connectOrCreate: {
          where: { id: documentId },
          create: {
            dateOnLetter,
            dateReceived,
            documentFile: {
              connectOrCreate: {
                where: { id: documentFile.id },
                create: {
                  fileClassification: documentFile.fileClassification,
                  fileType: documentFile.fileType,
                  fileLocation: {
                    connectOrCreate: {
                      where: { id: documentFile.fileLocation?.id },
                      create: {
                        location: documentFile.fileLocation?.location || "",
                        column: documentFile.fileLocation?.column,
                        row: documentFile.fileLocation?.row,
                      },
                    },
                  },
                },
              },
            },
            subject,
            issue,
            originatingOrganization: {
              connectOrCreate: {
                where: { id: originatingOrganization.id },
                create: {
                  name: originatingOrganization.name,
                  postalAddress: originatingOrganization.postalAddress,
                  contact: originatingOrganization.contact,
                  email: originatingOrganization.email,
                },
              },
            },
            addressee: { connect: { id: addressee?.id } },
            medias: {
              connect: {
                id: mediaId,
              },
            },
          },
        },
      },
      receiver: { connect: { id: receiver.id } },
      sender: { connect: { id: sender?.id } },
    },
    update: {
      dispatched,
      document: {
        update: {
          where: { id: documentId },
          data: {
            dateOnLetter,
            dateReceived,
            documentFile: {
              connectOrCreate: {
                where: { id: documentFile.id },
                create: {
                  fileClassification: documentFile.fileClassification,
                  fileType: documentFile.fileType,
                  fileLocation: {
                    connectOrCreate: {
                      where: { id: documentFile.fileLocation?.id },
                      create: {
                        location: documentFile.fileLocation?.location || "",
                        column: documentFile.fileLocation?.column,
                        row: documentFile.fileLocation?.row,
                      },
                    },
                  },
                },
              },
            },
            subject,
            issue,
            originatingOrganization: {
              connectOrCreate: {
                where: { id: originatingOrganization.id },
                create: {
                  name: originatingOrganization.name,
                  postalAddress: originatingOrganization.postalAddress,
                  contact: originatingOrganization.contact,
                  email: originatingOrganization.email,
                },
              },
            },
            addressee: { connect: { id: addressee?.id } },
            medias: {
              connect: {
                id: mediaId,
              },
            },
          },
        },
      },
      receiver: { connect: { id: receiver?.id } },
      sender: { connect: { id: sender?.id } },
    },
  });
}

export const deleteIncomingMail = async (id: string) =>
  await prisma.incomingMail.delete({
    where: { id },
    include: incomingMailDataInclude,
  });
