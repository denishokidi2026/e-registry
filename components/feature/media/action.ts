"use server";

import { getServerSession } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";

export async function removeMedia(input: {
  documentId: string;
  mediaId: string;
}) {
  const { user } = await getServerSession();
  if (!user) throw Error("Unauthorized");

  const { documentId, mediaId } = input;

  const data = await prisma.document.update({
    where: { id: documentId },
    data: {
      medias: {
        disconnect: { id: mediaId },
      },
    },
  });
  return data;
}
