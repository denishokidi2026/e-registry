import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import FieldClient from "../field-client";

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
      <CardContent className="flex flex-row items-center *:flex-1 gap-3">
        <FieldClient
          form={form}
          name="sender"
          title="sender"
          clientType="SENDER"
        />
        <FieldClient
          form={form}
          name="receiver"
          title="receiver"
          clientType="RECEIVER"
          showFileNumber
        />
      </CardContent>
    </Card>
  );
}
