import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "../lib/prisma";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function Page() {
    const users = await prisma.user.findMany()

    return (
        <div className='flex flex-col gap-6'>
            <div className=" grid grid-cols-2 gap-3">
                <Card>
                    <CardHeader>
                        <CardTitle>56</CardTitle>
                        <CardDescription>Incoming Mails</CardDescription>
                    </CardHeader>
                </Card>
                  <Card>
                    <CardHeader>
                        <CardTitle>56</CardTitle>
                        <CardDescription>Outgoing Mails</CardDescription>
                    </CardHeader>
                </Card>
            </div>
            <div className='grid grid-cols-2 gap-3 '>
                 <Link href="/incoming-mail" className={buttonVariants()}>
                  Incoming Mails
                </Link>
                 <Link href="/outgoing-mail" className={buttonVariants()}>
                  Outgoing Mails
                </Link>
              
            </div>
            <h1>Table showing Pending Mails</h1>
            <Table className='border'>
                <TableHeader>
                    <TableRow className='bg-gray-100 *:border'>
                        <TableHead>No.</TableHead>
                        <TableHead>Sender</TableHead>
                        <TableHead>Receiver</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Document</TableHead>
                        <TableHead>Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow className='bg-white *:border'>
                        <TableCell>1</TableCell>
                        <TableCell>
                            <span>John Doe</span>
                            <span>07724537478</span>
                        </TableCell>
                        <TableCell>
                            <span>Jane Smith</span>
                            <span>Town Clerk</span>
                        </TableCell>
                        <TableCell><Badge variant="destructive">Pending</Badge></TableCell>
                        <TableCell>Release Letter for John Doe</TableCell>
                        <TableCell>2023-10-01</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}