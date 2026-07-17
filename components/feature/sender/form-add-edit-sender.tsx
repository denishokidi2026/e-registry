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
import { useUpsertSenderMutation } from "./mutation";

interface Props {
  sender?: ClientData;
  showFileNumber?: boolean;
  clientType: ClientType;

  open: boolean;
  setOpen: (open: boolean) => void;
}
export default function FormAddEditSender({
  sender,
  showFileNumber,
  open,
  setOpen,
  clientType,
}: Props) {
  const form = useForm<ClientSchema>({
    resolver: zodResolver(clientSchema),
    values: {
      id: sender?.id || "",
      user: sender?.user!,
    },
  });

  const { mutate, isPending } = useUpsertSenderMutation();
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
            {sender ? `Update ${clientType}` : `Create a new ${clientType}`}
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
                name={"user.title"}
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
                  {sender ? "Update sender" : "Create sender"}
                </LoadingButton>
              </FormFooter>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
