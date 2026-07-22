"use client";

import { ClientData } from "@/lib/types";

import { ClientType } from "@/lib/generated/prisma/enums";
import { useState } from "react";
import { Button, ButtonProps } from "../../ui/button";
import FormAddEditClient from "./form-add-edit-client";

interface Props extends ButtonProps {
  client?: ClientData;
  showFileNumber?: boolean;
  clientType: ClientType;
  initialValue?: string;
  onClientAdded: (client: ClientData) => void;
}

export default function ButtonAddEditClient({
  client,
  showFileNumber,
  clientType,
  initialValue,
  onClientAdded,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        title={client ? `Update ${clientType}` : `Create a new ${clientType}`}
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditClient
        open={open}
        setOpen={setOpen}
        client={client}
        showFileNumber={showFileNumber}
        clientType={clientType}
        onClientAdded={onClientAdded}
        initialValue={initialValue}
      />
    </>
  );
}
