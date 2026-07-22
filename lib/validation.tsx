import { z } from "zod";
import { ClientType, DocumentFileType, Role } from "./generated/prisma/enums";
const requiredString = z.string().trim();

// sign up
export const signUpSchema = z
  .object({
    name: requiredString.min(1, { error: "Please enter your name" }),
    // contact: z.string().optional(),
    email: z.email().trim().min(1, { error: "Please enter a correct email" }),
    password: requiredString.min(1, { error: "Password is required " }),
    passwordConfirmation: requiredString.min(1, {
      error: "Please confirm password",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.passwordConfirmation) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords are not matching.",
        path: ["passwordConfirmation"],
      });
    }
  });
export type SignUpSchema = z.infer<typeof signUpSchema>;

// sign in
export const signInSchema = z.object({
  email: z.email().trim().min(1, { error: "Please enter a correct email" }),
  password: requiredString.min(1, { error: "Password is required " }),
  rememberMe: z.boolean(),
});
export type SignInSchema = z.infer<typeof signInSchema>;

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Name is required" }),
  title: z.string().min(1, { message: "Title is required" }),
  email: z.email().nullish(),
  contact: z.string().nullish(),
  role: z.enum(Role, { error: "Please choose a role to proceed" }),
});
export type UserSchema = z.infer<typeof userSchema>;

export const fileLocationSchema = z.object({
  id: z.string().optional(),
  location: requiredString.min(1, "Please indicate the correct location"),
  row: z.string().nullish(),
  column: z.string().nullish(),
});
export type FileLocationSchema = z.infer<typeof fileLocationSchema>;

export const documentFileSchema = z.object({
  id: z.string().optional(),
  fileClassification: z.string().nullish(),
  fileLocation: fileLocationSchema.nullish(),
  fileType: z.enum(DocumentFileType, {
    error: "Select a document file type to proceed",
  }),
});
export type DocumentFileSchema = z.infer<typeof documentFileSchema>;

export const clientSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
  documentFile: documentFileSchema.nullish(),
  clientType: z.enum(ClientType, {
    error: "Choose a correct client type to proceed",
  }),
});
export type ClientSchema = z.infer<typeof clientSchema>;

export const originatingOrganizationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Originating Organization is required" }),
  postalAddress: z
    .string()
    .min(1, { message: "Please add the postal address" }),
  email: z.email().optional(),
  contact: z.string().optional(),
});
export type OriginatingOrganizationSchema = z.infer<
  typeof originatingOrganizationSchema
>;

export const blackMinutingsSchema = z.object({
  id: z.string().optional(),
  user: userSchema,
  fileNumber: z.string().optional(),
});
export type BlackMinutingsSchema = z.infer<typeof blackMinutingsSchema>;

export const documentSchema = z
  .object({
    id: z.string().optional(),
    documentFile: documentFileSchema,
    subject: z.string().min(1, { message: "Subject is is a must" }),
    dateOnLetter: z.date({ error: "Please choose the correct date on letter" }),
    dateReceived: z.date({ error: "Please choose the correct date received" }),
    originatingOrganization: originatingOrganizationSchema,
    addressee: clientSchema,
    issue: z.string().nullish(),
  })
  .superRefine((data, ctx) => {
    if (!data.addressee.user.name) {
      ctx.addIssue({
        path: ["addressee"],
        message: "Please address the letter",
        code: "custom",
      });
    }
  });
export type DocumentSchema = z.infer<typeof documentSchema>;

export const incomingMailSchema = z
  .object({
    id: z.string().optional(),
    sender: clientSchema,
    receiver: clientSchema.optional(),
    document: documentSchema,
    dispatched: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (!data.sender.user.name) {
      ctx.addIssue({
        path: ["sender"],
        message: "Let us know the person submitting the letter",
        code: "custom",
      });
    }
  });
export type IncomingMailSchema = z.infer<typeof incomingMailSchema>;

export const outgoingMailSchema = z.object({
  id: z.string().optional(),
  sender: clientSchema,
  receiver: clientSchema,
  document: documentSchema,
  dispatched: z.boolean(),
});
export type OutgoingMailSchema = z.infer<typeof outgoingMailSchema>;
