import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";
import FieldClient from "../field-client";

export function FieldAddressee({
  form,
}: {
  form: UseFormReturn<IncomingMailSchema>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Addressee</CardTitle>
        <CardDescription>
          This is the person the letter is being addressed to
        </CardDescription>
      </CardHeader>
      <CardContent className=" space-y-4">
        <FieldClient
          form={form}
          name="document.addressee"
          title={"addressee"}
          clientType={"ADDRESSEE"}
        />
      </CardContent>
    </Card>
  );
}
