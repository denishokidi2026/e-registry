import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";
import FieldClient from "../feature/field-client";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function FieldSenderReceiver({
  form,
}: {
  form: UseFormReturn<IncomingMailSchema>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sender and Receiver</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldClient form={form} name="sender" />
        <FieldClient form={form} name="receiver" />
      </CardContent>
    </Card>
  );
}
