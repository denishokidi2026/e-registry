import { title } from "process";
import { z } from "zod";
import { Role } from "./generated/prisma/enums";

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Name is required" }),
  title: z.string().min(1, { message: "Title is required" }),
  email: z.email().nullish(),
  contact: z.string().nullish(),
  role: z.enum(Role),
});
export type UserSchema = z.infer<typeof userSchema>;

export const senderSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
});
export type SenderSchema = z.infer<typeof senderSchema>;

export const receiverSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
  fileNumber: z.string().optional(),
});
export type ReceiverSchema = z.infer<typeof receiverSchema>;

export const originatingOrganizationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Originating Organization is required" }),
  postalAddress: z.string(),
  email: z.email().optional(),
  contact: z.string().optional(),
});
export type OriginatingOrganizationSchema = z.infer<
  typeof originatingOrganizationSchema
>;

export const adresseeSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
  fileNumber: z.string().optional(),
});
export type AdresseeSchema = z.infer<typeof adresseeSchema>;

export const blackMinutingsSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
  fileNumber: z.string().optional(),
});
export type BlackMinutingsSchema = z.infer<typeof blackMinutingsSchema>;

export const documentSchema = z.object({
  id: z.string().optional(),
  fileClassification: z
    .string()
    .min(1, { message: "File Classification is required" }),
  subject: z.string().min(1, { message: "Subject is required" }),
  dateOnLetter: z.date({ error: "Please choose the correct date on letter" }),
  dateReceived: z.date({ error: "Please choose the correct date received" }),
  originatingOrganization: originatingOrganizationSchema,
  adressee: adresseeSchema,
  issue: z.string().optional(),
  blackMinutings: z.array(blackMinutingsSchema).optional(),
});
export type DocumentSchema = z.infer<typeof documentSchema>;

export const incomingMailSchema = z.object({
  id: z.string().optional(),
  sender: senderSchema,
  receiver: receiverSchema,
  document: documentSchema,
});
export type IncomingMailSchema = z.infer<typeof incomingMailSchema>;

export const outgoingMailSchema = z.object({
  id: z.string().optional(),
  sender: senderSchema,
  receiver: receiverSchema,
  document: documentSchema,
});
export type OutgoingMailSchema = z.infer<typeof outgoingMailSchema>;
