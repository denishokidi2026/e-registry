"use client";

import { SenderData } from "@/lib/types";

import { useState } from "react";
import { Button, ButtonProps } from "../../ui/button";
import FormAddEditSender from "./form-add-edit-sender";

interface Props extends ButtonProps {
  sender?: SenderData;
}

export default function ButtonAddEditSender({ sender, ...props }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        title={sender ? "Update sender" : "Create a new sender"}
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditSender open={open} setOpen={setOpen} sender={sender} />
    </>
  );
}
