"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { IncomingMailData } from "@/lib/types";
import { useState } from "react";
import FormAddEditIncomingMail from "./form-add-edit-incoming-mail";

interface Props extends ButtonProps {
  incomingMail?: IncomingMailData;
}
export default function ButtonAddEditIncomingMailForm({
  incomingMail,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        title={
          incomingMail ? "Edit incoming mail" : "create a new incoming mail"
        }
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditIncomingMail
        open={open}
        setOpen={setOpen}
        incomingMail={incomingMail}
      />
    </>
  );
}
