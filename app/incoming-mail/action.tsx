'use server'

import { prisma } from "@/lib/prisma"
import { cache } from "react"

export const getAllSenders = cache(async ()=>{
    const data = await prisma.user.findMany({include:{adressees:true,receivers:true,senders:true}})
})