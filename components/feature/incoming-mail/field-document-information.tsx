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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";

export function FieldDocumentInformation({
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
        <FormField
          control={form.control}
          name="document.fileClassification"
          render={({ field }) => (
            <FormItem>
              <FormLabel>File Classification/ File Number</FormLabel>
              <FormControl>
                <Input placeholder="enter file classification" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="document.subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input placeholder="enter subject" {...field} />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center gap-2 *:flex-1">
          <FieldDate
            form={form}
            name="document.dateOnLetter"
            title="Date on Letter"
            placeholder="choose date on letter"
          />
          <FieldDate
            form={form}
            name="document.dateReceived"
            title="Date received"
            placeholder="choose date received"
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
