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
import { OriginatingOrganizationData } from "@/lib/types";
import {
  originatingOrganizationSchema,
  OriginatingOrganizationSchema,
} from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useUpsertOriginatingOrganizationMutation } from "./mutation";

interface Props {
  originatingOrganization?: OriginatingOrganizationData;
  open: boolean;
  setOpen: (open: boolean) => void;
  initialValue?: string;
  onOriginatingOrganizationAdded: (
    originatingOrganization: OriginatingOrganizationData,
  ) => void;
}

export default function FormAddEditOriginatingOrganization({
  originatingOrganization,
  open,
  setOpen,
  initialValue,
  onOriginatingOrganizationAdded,
}: Props) {
  const form = useForm<OriginatingOrganizationSchema>({
    resolver: zodResolver(originatingOrganizationSchema),
    values: {
      id: originatingOrganization?.id || "",
      name: originatingOrganization?.name || initialValue || "",
      postalAddress: originatingOrganization?.postalAddress || "",
      contact: originatingOrganization?.contact || "",
      email: originatingOrganization?.email || "",
    },
  });

  const { mutate, isPending } = useUpsertOriginatingOrganizationMutation();
  function submitForm(data: OriginatingOrganizationSchema) {
    mutate(data, {
      onSuccess: (data) => {
        setOpen(false);
        onOriginatingOrganizationAdded(data);
      },
    });
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className={"capitalize"}>
            {originatingOrganization
              ? `Update origin organization`
              : `Create a new origin organization`}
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
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>Organization/user name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Ministry Of Health"
                        {...field}
                      />
                    </FormControl>{" "}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="postalAddress"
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
                name="email"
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
                name="contact"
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
              <FormFooter>
                <LoadingButton
                  type="button"
                  loading={isPending}
                  onClick={form.handleSubmit(submitForm)}
                >
                  {originatingOrganization ? "Update value" : "Create value"}
                </LoadingButton>
              </FormFooter>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
