"use server";

import { prisma } from "@/lib/prisma";
import { clientDataInclude } from "@/lib/types";
import { ClientSchema, clientSchema } from "@/lib/validation";
import { cache } from "react";

export const getAllClients = cache(async () => {
  const data = await prisma.client.findMany({ include: clientDataInclude });
  return data;
});

export async function upsertClient(input: ClientSchema) {
  const {
    id,
    documentFile,
    clientType,
    user: { name, title, contact, email, role, id: userId },
  } = clientSchema.parse(input);

  return await prisma.client.upsert({
    where: { id },
    create: {
      user: {
        connectOrCreate: {
          where: { id: userId || "" },
          create: {
            name,
            title,
            contact,
            email,
            role,
          },
        },
      },
      clientType,
      documentFiles: {
        connectOrCreate: {
          where: { id: documentFile?.id },
          create: {
            fileType: documentFile?.fileType,
            fileClassification: documentFile?.fileClassification,
            fileLocation: {
              connectOrCreate: {
                where: { id: documentFile?.fileLocation?.id },
                create: {
                  location: documentFile?.fileLocation?.location || "",
                  column: documentFile?.fileLocation?.column,
                  row: documentFile?.fileLocation?.row,
                },
              },
            },
          },
        },
      },
    },
    update: {
      user: {
        connectOrCreate: {
          where: { id: userId || "" },
          create: {
            name,
            title,
            contact,
            email,
            role,
          },
        },
      },
      clientType,
      documentFiles: {
        connectOrCreate: {
          where: { id: documentFile?.id },
          create: {
            fileType: documentFile?.fileType,
            fileClassification: documentFile?.fileClassification,
            fileLocation: {
              connectOrCreate: {
                where: { id: documentFile?.fileLocation?.id },
                create: {
                  location: documentFile?.fileLocation?.location || "",
                  column: documentFile?.fileLocation?.column,
                  row: documentFile?.fileLocation?.row,
                },
              },
            },
          },
        },
      },
    },
    include: clientDataInclude,
  });
}
