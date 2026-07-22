"use server";

import { prisma } from "@/lib/prisma";
import { originatingOrganizationDataInclude } from "@/lib/types";
import {
  OriginatingOrganizationSchema,
  originatingOrganizationSchema,
} from "@/lib/validation";
import { cache } from "react";

export const getAllOriginatingOrganizations = cache(async () => {
  const data = await prisma.originatingOrganization.findMany({
    include: originatingOrganizationDataInclude,
  });
  return data;
});

export async function upsertOriginatingOrganization(
  input: OriginatingOrganizationSchema,
) {
  const { id, name, postalAddress, contact, email } =
    originatingOrganizationSchema.parse(input);

  return await prisma.originatingOrganization.upsert({
    where: { id },
    create: {
      name,
      postalAddress,
      contact,
      email,
    },
    update: {
      name,
      postalAddress,
      contact,
      email,
    },
    include: originatingOrganizationDataInclude,
  });
}
