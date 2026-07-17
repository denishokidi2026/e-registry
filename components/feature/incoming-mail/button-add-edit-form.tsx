"use client";

import { Form } from "@/components/ui/form";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { IncomingMailData } from "@/lib/types";
import {
  ClientSchema,
  incomingMailSchema,
  IncomingMailSchema,
  OriginatingOrganizationSchema,
} from "@/lib/validation";
import { Button, ButtonProps } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FieldAddressee } from "./field-addressee";
import { FieldDocumentInformation } from "./field-document-information";
import { FieldOriginatingOrganization } from "./field-originating-organization";
import { FieldSenderReceiver } from "./field-sender-receiver";

interface Props extends ButtonProps {
  incomingMail?: IncomingMailData;
}
export default function ButtonAddEditForm({ incomingMail, ...props }: Props) {
  const [open, setOpen] = useState(false);
  const [now, _] = useState<Date>(new Date());
  const form = useForm<IncomingMailSchema>({
    resolver: zodResolver(incomingMailSchema),
    values: {
      document: {
        ...incomingMail?.document,
        dateReceived: incomingMail?.document.dateReceived || now,
        fileClassification: incomingMail?.document.fileClassification || "",
        subject: incomingMail?.document.subject || "",
        dateOnLetter: incomingMail?.document.dateOnLetter!,
        originatingOrganization: incomingMail?.document
          .originatingOrganization as OriginatingOrganizationSchema,
        addressee: incomingMail?.document.addressee as ClientSchema,
      },
      receiver: incomingMail?.receiver as ClientSchema,
      sender: incomingMail?.sender as ClientSchema,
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
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="max-w-5xl mx-auto"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <FieldDocumentInformation form={form} />
                  <FieldAddressee form={form} />
                </div>
                <div className="space-y-4">
                  <FieldOriginatingOrganization form={form} />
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
