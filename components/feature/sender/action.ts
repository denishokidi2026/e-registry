"use server";

import { prisma } from "@/lib/prisma";
import { ClientSchema, clientSchema } from "@/lib/validation";
import { cache } from "react";

async function allSenders() {
  return await prisma.sender.findMany();
}
export const getAllSenders = cache(allSenders);

export async function upsertSender(input: ClientSchema) {
  const { id, user } = clientSchema.parse(input);

  return await prisma.sender.upsert({
    where: { id },
    create: {
      user: { connect: { id: user.id } },
    },
    update: {
      user: { connect: { id: user.id } },
    },
  });
}
