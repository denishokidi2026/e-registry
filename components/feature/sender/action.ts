"use server";

import { prisma } from "@/lib/prisma";
import { SenderSchema, senderSchema } from "@/lib/validation";
import { headers } from "next/headers";
import { forbidden, unauthorized } from "next/navigation";
import { cache } from "react";

async function allSenders() {
  return await prisma.sender.findMany();
}
export const getAllSenders = cache(allSenders);

export async function upsertSender(input: SenderSchema) {
  const { id,user, } = senderSchema.parse(input);

  
  return await prisma.sender.upsert({
    where: { id },
    create: {
    user:{connect:{id:user.id}}
    },
    update: {
    user:{connect:{id:user.id}}
    },
  });
}