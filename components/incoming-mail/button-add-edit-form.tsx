"use client";

import { Form } from "@/components/ui/form";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button, ButtonProps } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { IncomingMailData } from "../../lib/types";
import {
  incomingMailSchema,
  IncomingMailSchema,
  ReceiverSchema,
  SenderSchema,
} from "../../lib/validation";
import { FieldDocumentInformation } from "./field-document-information";
import { FieldSenderReceiver } from "./field-sender-receiver";

interface Props extends ButtonProps {
  incomingMail?: IncomingMailData;
}
export default function ButtonAddEditForm({ incomingMail, ...props }: Props) {
  const [open, setOpen] = useState(false);
  const form = useForm<IncomingMailSchema>({
    resolver: zodResolver(incomingMailSchema),
    defaultValues: {
      document: incomingMail?.document,
      receiver: incomingMail?.receiver as ReceiverSchema,
      sender: incomingMail?.sender as SenderSchema,
    },
  });
  function onSubmit(input: IncomingMailSchema) {}

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button {...props} />
      </SheetTrigger>
      <SheetContent side="top" className={""}>
        <div className="h-dvh overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              {incomingMail ? "Edit" : "Add"} Incoming Mail
            </SheetTitle>
          </SheetHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div>
                <div>
                  <FieldDocumentInformation form={form} />
                  <FieldSenderReceiver form={form} />
                </div>
              </div>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
