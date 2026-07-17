import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { IncomingMailSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";

export function FieldOriginatingOrganization({
  form,
}: {
  form: UseFormReturn<IncomingMailSchema>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Origin of the letter</CardTitle>
      </CardHeader>
      <CardContent className=" space-y-4">
        <FormField
          control={form.control}
          name="document.originatingOrganization.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Organization/user name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Ministry Of Health" {...field} />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="document.originatingOrganization.postalAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Postal Address</FormLabel>
              <FormControl>
                <Input placeholder="e.g., P.O. Box 001" {...field} />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="document.originatingOrganization.email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="e.g., ruth.aceng@moh.go.ug."
                  {...field}
                />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="document.originatingOrganization.contact"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact</FormLabel>
              <FormControl>
                <Input placeholder="e.g., 0772349283" {...field} />
              </FormControl>{" "}
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
