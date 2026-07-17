import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusIcon } from "lucide-react";
import ButtonAddEditForm from "../../components/feature/incoming-mail/button-add-edit-form";

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div className=" grid grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Completed</CardTitle>
            <CardDescription>20</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
            <CardDescription>5</CardDescription>
          </CardHeader>
        </Card>
      </div>
      <ButtonAddEditForm>
        <PlusIcon className="inline" /> Incoming Mail
      </ButtonAddEditForm>
      <Table className="border">
        <TableHeader>
          <TableRow className="bg-gray-100 *:border">
            <TableHead>No.</TableHead>
            <TableHead>Sender</TableHead>
            <TableHead>Receiver</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Document</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="bg-white *:border">
            <TableCell>1</TableCell>
            <TableCell>
              <span>John Doe</span>
              <span>07724537478</span>
            </TableCell>
            <TableCell>
              <span>Jane Smith</span>
              <span>Town Clerk</span>
            </TableCell>
            <TableCell>
              <Badge variant="destructive">Pending</Badge>
            </TableCell>
            <TableCell>Release Letter for John Doe</TableCell>
            <TableCell>2023-10-01</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
