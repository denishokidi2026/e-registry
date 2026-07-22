import FieldDate from "@/components/feature/field-date";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";
import FieldClient from "../client/field-client";
import FieldDocumentFile from "../document-file/field-document-file";

export function SectionDocumentInformation({
  form,
}: {
  form: UseFormReturn<IncomingMailSchema>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Document information</CardTitle>
        <CardDescription>Metadata of this incoming mail</CardDescription>
      </CardHeader>
      <CardContent className=" space-y-4">
        <FieldDocumentFile
          form={form}
          name="document.documentFile"
          title={"File Classification/ File Number"}
          required
        />

        <FormField
          control={form.control}
          name="document.subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>Subject</FormLabel>
              <FormControl>
                <Textarea placeholder="enter subject" {...field} />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
        <FieldClient
          form={form}
          name="document.addressee"
          title={"addressee"}
          clientType={"ADDRESSEE"}
          description="This is the person the letter is being addressed to"
          required
        />
        <div className="flex items-center gap-2 *:flex-1">
          <FieldDate
            form={form}
            name="document.dateOnLetter"
            title="Date on Letter"
            placeholder="choose date on letter"
            required
          />
          <FieldDate
            form={form}
            name="document.dateReceived"
            title="Date received"
            placeholder="choose date received"
            required
          />
        </div>
        <FormField
          control={form.control}
          name="document.issue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="optionally enter details about the issue"
                  {...field}
                  value={field.value!}
                />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
