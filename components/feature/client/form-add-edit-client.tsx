import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormFooter,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import LoadingButton from "@/components/ui/loading-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ClientType } from "@/lib/generated/prisma/enums";
import { ClientData } from "@/lib/types";
import { clientSchema, ClientSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useUpsertClientMutation } from "./mutation";

interface Props {
  client?: ClientData;
  showFileNumber?: boolean;
  clientType: ClientType;

  open: boolean;
  setOpen: (open: boolean) => void;
}
export default function FormAddEditClient({
  client,
  showFileNumber,
  open,
  setOpen,
  clientType,
}: Props) {
  const form = useForm<ClientSchema>({
    resolver: zodResolver(clientSchema),
    values: {
      id: client?.id || "",
      user: {
        id: client?.user.id || "",
        role: client?.user.role || "USER",
        name: client?.user.name || "",
        title: client?.user.title || "",
        contact: client?.user.contact || "",
        email: client?.user.email || "",
      }!,
      clientType: client?.clientType || clientType,
      fileNumber: client?.fileNumber || "",
    },
  });

  const { mutate, isPending } = useUpsertClientMutation();
  function submitForm(data: ClientSchema) {
    mutate(data, {
      onSuccess: () => setOpen(false),
    });
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className={"capitalize"}>
            {client ? `Update ${clientType}` : `Create a new ${clientType}`}
          </SheetTitle>
        </SheetHeader>
        <div className="h-svh px-4">
          <Form {...form}>
            {/* <pre>{JSON.stringify(form.formState.errors, null, 2)}</pre> */}
            <form
              onSubmit={form.handleSubmit(submitForm)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name={"user.name"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Okidi Denish" {...field} />
                    </FormControl>
                    <FormDescription />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"user.title"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., IT officer" {...field} />
                    </FormControl>
                    <FormDescription />
                  </FormItem>
                )}
              />
              {showFileNumber && (
                <FormField
                  control={form.control}
                  name={"fileNumber"}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>File number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., CR/20206/004" {...field} />
                      </FormControl>
                      <FormDescription />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name={"user.email"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="e.g., denishokidi@gmail.com"
                        {...field}
                        value={field.value!}
                      />
                    </FormControl>
                    <FormDescription />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"user.contact"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact</FormLabel>
                    <FormControl>
                      <Input
                        type="contact"
                        placeholder="e.g., 0776426374"
                        {...field}
                        value={field.value!}
                      />
                    </FormControl>
                    <FormDescription />
                  </FormItem>
                )}
              />
              <FormFooter>
                <LoadingButton
                  type="button"
                  loading={isPending}
                  onClick={form.handleSubmit(submitForm)}
                >
                  {client ? "Update sender" : "Create sender"}
                </LoadingButton>
              </FormFooter>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
