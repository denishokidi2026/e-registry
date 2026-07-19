import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { prisma } from "../../../lib/prisma";

export default async function Page() {
  const users = await prisma.user.findMany();

  return (
    <div className="flex flex-col gap-6 ps-4 pe-4 pt-6 pb-6">
      <h1>List of Users</h1>
      <div className="flex flex-col gap-4">
        {users.map((user) => (
          <Card key={user.id} className="w-md">
            <CardHeader>
              <CardTitle>
                {user.name} <Badge>{user.title}</Badge>
              </CardTitle>
              <CardDescription>{user.contact}</CardDescription>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
