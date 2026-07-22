"use documentFile";

import { DocumentFileData } from "@/lib/types";

import { useState } from "react";
import { Button, ButtonProps } from "../../ui/button";
import FormAddEditDocumentFile from "./form-add-edit-document-file";

interface Props extends ButtonProps {
  documentFile?: DocumentFileData;
  initialValue?: string;
  onDocumentFileAdded: (documentFile: DocumentFileData) => void;
}

export default function ButtonAddEditDocumentFile({
  documentFile,
  initialValue,
  onDocumentFileAdded,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        title={
          documentFile ? `Update document file` : `Create a new document file`
        }
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditDocumentFile
        open={open}
        setOpen={setOpen}
        documentFile={documentFile}
        onDocumentFileAdded={onDocumentFileAdded}
        initialValue={initialValue}
      />
    </>
  );
}
