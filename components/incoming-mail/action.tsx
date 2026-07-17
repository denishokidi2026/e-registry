"use server";

import { prisma } from "@/lib/prisma";
import { clientDataInclude } from "@/lib/types";
import { cache } from "react";

export const getAllClients = cache(async () => {
  const data = await prisma.client.findMany({ include: clientDataInclude });
  return data;
});
