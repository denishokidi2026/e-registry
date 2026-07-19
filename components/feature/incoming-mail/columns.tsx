import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { IncomingMailData } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { differenceInDays, formatDate } from "date-fns";
import { ArrowUpRight, Edit3Icon, SendIcon } from "lucide-react";
import CellClient from "../client/cell-client";
import CellDocument from "../document/cell-document";
import ButtonAddEditIncomingMailForm from "./button-add-edit-incoming-mail-form";

export const useIncomingMailsColumns: ColumnDef<IncomingMailData>[] = [
  {
    id: "index",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="s/n"
        className="text-muted-foreground"
      />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatNumber(row.index + 1)}
      </span>
    ),
  },
  {
    accessorKey: "document.originatingOrganization.name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Organization/ owner" />
    ),
    cell: ({ row }) => {
      const {
        document: { originatingOrganization },
      } = row.original;
      if (!originatingOrganization) return "Not defined";
      const { name, postalAddress } = originatingOrganization;
      return (
        <div>
          <div>{name}</div>
          <div className="text-muted-foreground text-xs">{postalAddress}</div>
        </div>
      );
    },
  },

  {
    accessorKey: "document.subject",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Correspondence/ document" />
    ),
    cell: ({ row }) => <CellDocument incomingMail={row.original} />,
  },
  {
    accessorKey: "dispatched",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Dispatch" />
    ),
    cell: ({ row }) => {
      const dispatched = row.original.dispatched;
      return (
        <Badge variant={dispatched ? "success" : "destructive"}>
          {dispatched ? "Completed" : "Pending"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "sender.user.name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Sent by" />
    ),
    cell: ({ row }) => (
      <CellClient client={{ ...row.original.sender, clientType: "SENDER" }} />
    ),
  },
  {
    accessorKey: "receiver.user.name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Received By Officer" />
    ),
    cell: ({ row }) => (
      <CellClient
        client={{ ...row.original.receiver, clientType: "RECEIVER" }}
      />
    ),
  },
  {
    accessorKey: "document.dateReceived",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Date received" />
    ),
    cell: ({ row }) => {
      const {
        document: { dateOnLetter, dateReceived },
      } = row.original;

      const dayDiff = differenceInDays(dateReceived, dateOnLetter);
      return (
        <div>
          <div>{formatDate(row.original.document.dateReceived, "PPPP")}</div>
          <div className="text-muted-foreground text-xs">{`${dayDiff} day${dayDiff === 1 ? "" : "s"} after writing`}</div>
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created at" />
    ),
    cell: ({ row }) => {
      const { createdAt, updatedAt } = row.original;
      const isUpdated = createdAt.toString() !== updatedAt.toString();

      return (
        <div>
          <span>{formatDate(row.original.createdAt, "PPPP")}</span>
          {isUpdated && (
            <div className="text-muted-foreground text-xs">
              (updated,{" "}
              <span>{formatDate(row.original.updatedAt, "PPPP")}</span>)
            </div>
          )}
        </div>
      );
    },
  },
  {
    id: "action",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Action"
        className="text-muted-foreground"
      />
    ),
    cell: ({ row }) => {
      const incomingMail = row.original;
      return (
        <ButtonGroup className="">
          <Button variant={"default"}>
            <SendIcon />
            Dispatch
          </Button>
          <ButtonAddEditIncomingMailForm
            variant={"outline"}
            incomingMail={incomingMail}
          >
            <Edit3Icon />
            Edit
          </ButtonAddEditIncomingMailForm>
          <Button variant={"outline"}>
            View <ArrowUpRight />
          </Button>
        </ButtonGroup>
      );
    },
  },
];
