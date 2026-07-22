import { hash as argonHash, verify as argonVerify } from "argon2";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { Role } from "./generated/prisma/enums";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: async (password) =>
        await argonHash(password, {
          memoryCost: 19456,
          timeCost: 2,
          parallelism: 1,
          hashLength: 32,
        }),
      verify: async ({ hash, password }) => await argonVerify(hash, password),
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        input: false,
        defaultValue: Role.ADMIN,
        required: true,
      },
      title: {
        type: "string",
        input: false,
        defaultValue: "Web-Manager",
        required: true,
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
export type SessionUser = typeof auth.$Infer.Session.session;
// export type ActiveOrganization = typeof auth.$Infer.ActiveOrganization;
// export type MemberData = typeof auth.$Infer.Member;
