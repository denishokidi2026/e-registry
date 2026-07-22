/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
"use client";

import { Form, FormFooter } from "@/components/ui/form";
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
import UploadSingleDocumentSection from "../media/upload-single-document-section";
import { useUpsertIncomingMailMutation } from "./mutation";
import { SectionAddresserSender } from "./section-addresser-sender";
import { SectionDocumentInformation } from "./section-document-information";

interface Props {
  incomingMail?: IncomingMailData;
  open: boolean;
  setOpen: (open: boolean) => void;
}
export default function FormAddEditIncomingMail({
  incomingMail,
  open,
  setOpen,
}: Props) {
  const media = incomingMail?.document.medias[0];
  const [now, _] = useState<Date>(new Date());
  const [mediaId, setMediaId] = useState<string | undefined>(media?.id);

  const form = useForm<IncomingMailSchema>({
    resolver: zodResolver(incomingMailSchema),
    values: {
      id: incomingMail?.id || "",
      dispatched: incomingMail?.dispatched || false,
      document: {
        id: incomingMail?.document.id || "",
        dateReceived: incomingMail?.document.dateReceived || now,
        documentFile: {
          id: incomingMail?.document.documentFileId || "",
          fileClassification:
            incomingMail?.document.documentFile?.fileClassification || "",
          fileType: incomingMail?.document.documentFile?.fileType || "SUBJECT",
          fileLocation: {
            id: incomingMail?.document.documentFile?.fileLocationId || "",
            location:
              incomingMail?.document.documentFile?.fileLocation?.location || "",
            row: incomingMail?.document.documentFile?.fileLocation?.row || "",
            column:
              incomingMail?.document.documentFile?.fileLocation?.column || "",
          },
        },
        subject: incomingMail?.document.subject || "",
        dateOnLetter: incomingMail?.document.dateOnLetter!,
        issue: incomingMail?.document.issue || "",
        originatingOrganization: {
          id: incomingMail?.document.originatingOrganizationId || "",
          postalAddress:
            incomingMail?.document.originatingOrganization?.postalAddress || "",
          name: incomingMail?.document.originatingOrganization?.name || "",
          email: incomingMail?.document.originatingOrganization?.email!,
          contact:
            incomingMail?.document.originatingOrganization?.contact || "",
        },
        addressee: {
          id: incomingMail?.document.addressee?.id || "",
          documentFile: null,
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
      sender: {
        id: incomingMail?.sender?.id || "",
        documentFile: null,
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
    mutate({ input, mediaId }, { onSuccess: () => setOpen(false) });
  }

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen} modal={false}>
        <SheetContent side="top" className={""}>
          <div className="h-dvh p-4 overflow-y-auto">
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
                    <SectionDocumentInformation form={form} />
                  </div>
                  <div className="space-y-4">
                    <SectionAddresserSender form={form} />
                    <UploadSingleDocumentSection
                      previousMedia={media}
                      documentId={incomingMail?.documentId!}
                      mediaIds={(urls) => {
                        setMediaId(urls[0]);
                      }}
                    />
                    {error && (
                      <div role="alert" className="text-destructive">
                        {error.message}
                      </div>
                    )}
                    <FormFooter className="col-span-2">
                      <LoadingButton
                        type="submit"
                        loading={isPending}
                        size={"lg"}
                        className="w-full"
                      >
                        {incomingMail ? "Update mail" : "Add to record"}
                      </LoadingButton>
                    </FormFooter>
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
