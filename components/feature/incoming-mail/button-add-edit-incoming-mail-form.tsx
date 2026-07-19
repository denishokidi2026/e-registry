/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import LoadingButton from "@/components/ui/loading-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { IncomingMailData } from "@/lib/types";
import { incomingMailSchema, IncomingMailSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FieldAddressee } from "./field-addressee";
import { FieldDocumentInformation } from "./field-document-information";
import { FieldOriginatingOrganization } from "./field-originating-organization";
import { FieldSenderReceiver } from "./field-sender-receiver";
import { useUpsertIncomingMailMutation } from "./mutation";

interface Props extends ButtonProps {
  incomingMail?: IncomingMailData;
}
export default function ButtonAddEditIncomingMailForm({
  incomingMail,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);
  const [now, _] = useState<Date>(new Date());
  const form = useForm<IncomingMailSchema>({
    resolver: zodResolver(incomingMailSchema),
    values: {
      id: incomingMail?.id || "",
      dispatched: incomingMail?.dispatched || false,
      document: {
        id: incomingMail?.document.id || "",
        dateReceived: incomingMail?.document.dateReceived || now,
        fileClassification: incomingMail?.document.fileClassification || "",
        subject: incomingMail?.document.subject || "",
        dateOnLetter: incomingMail?.document.dateOnLetter!,
        issue: incomingMail?.document.issue || "",
        originatingOrganization: {
          id: incomingMail?.document.originatingOrganizationId || "",
          postalAddress:
            incomingMail?.document.originatingOrganization?.postalAddress || "",
          name: incomingMail?.document.originatingOrganization?.name || "",
          email: incomingMail?.document.originatingOrganization?.email || "",
          contact:
            incomingMail?.document.originatingOrganization?.contact || "",
        },
        addressee: {
          id: incomingMail?.document.addressee?.id || "",
          fileNumber: incomingMail?.document.addressee?.fileNumber || "",
          clientType:
            incomingMail?.document.addressee?.clientType || "ADDRESSEE",
          user: {
            id: incomingMail?.document.addressee?.userId || "",
            name: incomingMail?.document.addressee?.user.name || "",
            title: incomingMail?.document.addressee?.user.title || "",
            contact: incomingMail?.document.addressee?.user.contact || "",
            email: incomingMail?.document.addressee?.user.email || "",
            role: incomingMail?.document.addressee?.user.role || "USER",
          },
        },
      },
      receiver: {
        id: incomingMail?.receiver?.id || "",
        fileNumber: incomingMail?.receiver?.fileNumber || "",
        clientType: incomingMail?.receiver?.clientType || "RECEIVER",
        user: {
          id: incomingMail?.receiver?.userId || "",
          name: incomingMail?.receiver?.user.name || "",
          title: incomingMail?.receiver?.user.title || "",
          contact: incomingMail?.receiver?.user.contact || "",
          email: incomingMail?.receiver?.user.email || "",
          role: incomingMail?.receiver?.user.role || "USER",
        },
      },
      sender: {
        id: incomingMail?.sender?.id || "",
        fileNumber: incomingMail?.sender?.fileNumber || "",
        clientType: incomingMail?.sender?.clientType || "SENDER",
        user: {
          id: incomingMail?.sender?.userId || "",
          name: incomingMail?.sender?.user.name || "",
          title: incomingMail?.sender?.user.title || "",
          contact: incomingMail?.sender?.user.contact || "",
          email: incomingMail?.sender?.user.email || "",
          role: incomingMail?.sender?.user.role || "USER",
        },
      },
    },
  });
  const { mutate, isPending, error } = useUpsertIncomingMailMutation();

  function onSubmit(input: IncomingMailSchema) {
    mutate(input, { onSuccess: () => setOpen(false) });
  }

  return (
    <>
      <Button
        title={
          incomingMail ? "Edit incoming mail" : "create a new incoming mail"
        }
        onClick={() => setOpen(true)}
        {...props}
      />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="top" className={""}>
          {/* <pre>{JSON.stringify(form.formState.errors, null, 2)}</pre> */}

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
                    {error && (
                      <div role="alert" className="text-destructive">
                        {error.message}
                      </div>
                    )}
                    <LoadingButton type="submit" loading={isPending}>
                      {incomingMail ? "Update mail" : "Add to record"}
                    </LoadingButton>
                  </div>
                </div>
              </form>
            </Form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
