"use client";

import { ClientData } from "@/lib/types";

import { ClientType } from "@/lib/generated/prisma/enums";
import { useState } from "react";
import { Button, ButtonProps } from "../../ui/button";
import FormAddEditSender from "./form-add-edit-sender";

interface Props extends ButtonProps {
  sender?: ClientData;
  showFileNumber?: boolean;
  clientType: ClientType;
}

export default function ButtonAddEditClient({
  sender,
  showFileNumber,
  clientType,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        title={sender ? `Update ${clientType}` : `Create a new ${clientType}`}
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditSender
        open={open}
        setOpen={setOpen}
        sender={sender}
        showFileNumber={showFileNumber}
        clientType={clientType}
      />
    </>
  );
}
