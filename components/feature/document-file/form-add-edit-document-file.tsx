/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
import {
  Form,
  FormControl,
  FormField,
  FormFooter,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import LoadingButton from "@/components/ui/loading-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { DocumentFileData } from "@/lib/types";
import { documentFileSchema, DocumentFileSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FieldDocumentFileType from "./field-document-type";
import { useUpsertDocumentFileMutation } from "./mutation";

interface Props {
  documentFile?: DocumentFileData;
  open: boolean;
  setOpen: (open: boolean) => void;
  initialValue?: string;
  onDocumentFileAdded: (documentFile: DocumentFileData) => void;
}
export default function FormAddEditDocumentFile({
  documentFile,
  open,
  setOpen,
  initialValue,
  onDocumentFileAdded,
}: Props) {
  const form = useForm<DocumentFileSchema>({
    resolver: zodResolver(documentFileSchema),
    values: {
      id: documentFile?.id || "",
      fileType: documentFile?.fileType!,
      fileClassification: documentFile?.fileClassification || initialValue,
      fileLocation: {
        id: documentFile?.fileLocationId || "",
        location: documentFile?.fileLocation?.location || "",
        column: documentFile?.fileLocation?.column || "",
        row: documentFile?.fileLocation?.row || "",
      },
    },
  });

  const { mutate, isPending } = useUpsertDocumentFileMutation();
  function submitForm(data: DocumentFileSchema) {
    mutate(data, {
      onSuccess: (data) => {
        setOpen(false);
        onDocumentFileAdded(data);
      },
    });
  }

  return (
    <Sheet open={open} onOpenChange={setOpen} modal={false}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className={"capitalize"}>
            {documentFile
              ? `Update document file`
              : `Create a new document file`}
          </SheetTitle>
        </SheetHeader>
        <div className="h-svh px-4">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(submitForm)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name={"fileClassification"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>File Classification/ file number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., CR/LCC/102938 or Building plans"
                        {...field}
                        value={field.value!}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FieldDocumentFileType form={form} />
              <FormField
                control={form.control}
                name={"fileLocation.location"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Health Workers" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"fileLocation.column"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Column</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., column A"
                        {...field}
                        value={field.value!}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={"fileLocation.row"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Row</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Row 1"
                        {...field}
                        value={field.value!}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormFooter>
                <LoadingButton
                  type="button"
                  loading={isPending}
                  onClick={form.handleSubmit(submitForm)}
                  className="w-full"
                >
                  {documentFile ? "Update file" : "Create file"}
                </LoadingButton>
              </FormFooter>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
