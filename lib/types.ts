import { Prisma } from "./generated/prisma/client";

export const documentFileDataInclude = {
  fileLocation: true,
} satisfies Prisma.DocumentFileInclude;
export type DocumentFileData = Prisma.DocumentFileGetPayload<{
  include: typeof documentFileDataInclude;
}>;

export const clientDataInclude = {
  user: true,
  documentFiles: { include: documentFileDataInclude },
} satisfies Prisma.ClientInclude;
export type ClientData = Prisma.ClientGetPayload<{
  include: typeof clientDataInclude;
}>;

export interface MailHeaderSection {
  completedDispatch: number;
  pendingDispatch: number;
  allMails: number;
}

export const originatingOrganizationDataInclude =
  {} satisfies Prisma.OriginatingOrganizationInclude;
export type OriginatingOrganizationData =
  Prisma.OriginatingOrganizationGetPayload<{
    include: typeof originatingOrganizationDataInclude;
  }>;

export const documentDataInclude = {
  originatingOrganization: true,
  addressee: {
    include: clientDataInclude,
  },
  medias: true,
  documentFile: { include: documentFileDataInclude },
} satisfies Prisma.DocumentInclude;
export type DocumentData = Prisma.DocumentGetPayload<{
  include: typeof documentDataInclude;
}>;

export const incomingMailDataInclude = {
  document: {
    include: documentDataInclude,
  },
  sender: {
    include: clientDataInclude,
  },
  receiver: { include: clientDataInclude },
} satisfies Prisma.IncomingMailInclude;
export type IncomingMailData = Prisma.IncomingMailGetPayload<{
  include: typeof incomingMailDataInclude;
}>;

export const userDataInclude = {} satisfies Prisma.UserInclude;
export type UserData = Prisma.UserGetPayload<{
  include: typeof userDataInclude;
}>;

// Msc.
export interface Attachment {
  file: File;
  extension?: string;
  mediaId?: string;
  isUploading: boolean;
}

const comprehensiveUserDocumentInclude = {} satisfies Prisma.MediaInclude;
export type ComprehensiveUserDocumentData = Prisma.MediaGetPayload<{
  include: typeof comprehensiveUserDocumentInclude;
}>;
