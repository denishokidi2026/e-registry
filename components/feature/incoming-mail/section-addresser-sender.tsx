import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";
import FieldClient from "../client/field-client";
import FieldOriginatingOrganization from "../originating-organization/field-originating-organization";

export function SectionAddresserSender({
  form,
}: {
  form: UseFormReturn<IncomingMailSchema>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Originating organization/body & deliverer</CardTitle>
        <CardDescription>
          Details of the organization/body writing the mail and the deliverer
        </CardDescription>
      </CardHeader>
      <CardContent className=" space-y-4">
        <FieldOriginatingOrganization
          form={form}
          title={"Originating organization/ body"}
          description="This is the body/ individual who wrote the letter"
          name="document.originatingOrganization"
          required
        />
        <FieldClient
          form={form}
          name="sender"
          title={"Deliverer"}
          clientType={"SENDER"}
          description="This is the person submitting the letter"
          required
        />
      </CardContent>
    </Card>
  );
}
