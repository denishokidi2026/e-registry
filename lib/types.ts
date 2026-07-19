import { Prisma } from "./generated/prisma/client";

export const documentDataInclude = {
  originatingOrganization: true,
  addressee: { include: { user: true } },
} satisfies Prisma.DocumentInclude;
export type DocumentData = Prisma.DocumentGetPayload<{
  include: typeof documentDataInclude;
}>;

export const incomingMailDataInclude = {
  document: {
    include: documentDataInclude,
  },
  sender: { include: { user: true } },
  receiver: { include: { user: true } },
} satisfies Prisma.IncomingMailInclude;
export type IncomingMailData = Prisma.IncomingMailGetPayload<{
  include: typeof incomingMailDataInclude;
}>;

export const userDataInclude = {} satisfies Prisma.UserInclude;
export type UserData = Prisma.UserGetPayload<{
  include: typeof userDataInclude;
}>;

export const clientDataInclude = {
  user: true,
} satisfies Prisma.ClientInclude;
export type ClientData = Prisma.ClientGetPayload<{
  include: typeof clientDataInclude;
}>;

export interface MailHeaderSection {
  completedDispatch: number;
  pendingDispatch: number;
  allMails: number;
}
