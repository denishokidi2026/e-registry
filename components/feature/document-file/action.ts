"use server";

import { prisma } from "@/lib/prisma";
import { documentFileDataInclude } from "@/lib/types";
import { DocumentFileSchema, documentFileSchema } from "@/lib/validation";
import { cache } from "react";

export const getAllDocumentFiles = cache(async () => {
  const data = await prisma.documentFile.findMany({
    include: documentFileDataInclude,
  });
  return data;
});

export async function upsertDocumentFile(input: DocumentFileSchema) {
  const { id, fileType, fileClassification, fileLocation } =
    documentFileSchema.parse(input);

  return await prisma.documentFile.upsert({
    where: { id },
    create: {
      fileType,
      fileClassification,
      fileLocation: {
        connectOrCreate: {
          where: { id: fileLocation?.id },
          create: {
            location: fileLocation?.location || "",
            column: fileLocation?.column,
            row: fileLocation?.row,
          },
        },
      },
    },
    update: {
      fileType,
      fileClassification,
      fileLocation: {
        update: {
          where: { id: fileLocation?.id },
          data: {
            location: fileLocation?.location || "",
            column: fileLocation?.column,
            row: fileLocation?.row,
          },
        },
      },
    },
    include: documentFileDataInclude,
  });
}
