"use client";

import { DataTable } from "@/components/data-table/data-table";
import { EmptyContainer } from "@/components/query-container/empty-container";
import ErrorContainer from "@/components/query-container/error-container";
import { IncomingMailData } from "@/lib/types";
import { MailIcon, PlusIcon } from "lucide-react";
import ButtonAddEditIncomingMailForm from "./button-add-edit-incoming-mail-form";
import { useIncomingMailsColumns } from "./columns";
import { useAllIncomingMailsQuery } from "./query";

interface Props {
  initialData: IncomingMailData[];
}
export default function ListOfIncomingMails({ initialData }: Props) {
  const query = useAllIncomingMailsQuery(initialData);
  const { data, status } = query;

  if (status === "error") {
    return (
      <ErrorContainer
        query={query}
        errorMessage="Failed to fetch incoming mails"
      />
    );
  }
  if (!data.length) {
    return (
      <EmptyContainer
        title={"No incoming mails"}
        description="All created incoming mails shall appear here."
        icon={MailIcon}
        required
      >
        <ButtonAddEditIncomingMailForm variant={"secondary"}>
          Add incoming mail
        </ButtonAddEditIncomingMailForm>
      </EmptyContainer>
    );
  }
  return (
    <DataTable
      data={data}
      columns={useIncomingMailsColumns}
      filterColumn={{ id: "sender_user_name", label: "sender name" }}
      className="w-full"
    >
      <ButtonAddEditIncomingMailForm>
        <PlusIcon />
      </ButtonAddEditIncomingMailForm>
    </DataTable>
  );
}
