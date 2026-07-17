import { Prisma } from "./generated/prisma/client"

export const incomingMailDataInclude= {
document: true,
 receiver:{include:{user:true}},
 sender:{include:{user:true}},
} satisfies Prisma.IncomingMailInclude
export type IncomingMailData = Prisma.IncomingMailGetPayload<{
    include: typeof incomingMailDataInclude
}>

export const senderDataInclude= {
user: true,
} satisfies Prisma.SenderInclude
export type SenderData = Prisma.SenderGetPayload<{
    include: typeof senderDataInclude
}>

export const userDataInclude= {

} satisfies Prisma.UserInclude
export type UserData = Prisma.UserGetPayload<{
    include: typeof userDataInclude
}>