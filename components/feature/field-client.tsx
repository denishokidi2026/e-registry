import ButtonAddEditClient from "@/components/feature/client/button-add-edit-client";
import {
  ChosenClientCommandItem,
  CommandItemClient,
} from "@/components/feature/client/chosen-client-command-item";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { ClientType } from "@/lib/generated/prisma/enums";
import { useQuery } from "@tanstack/react-query";
import { ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import {
  FieldPath,
  FieldPathValue,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";
import { getAllClients } from "./client/action";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: FieldPath<T>;
  title: string;
  showFileNumber?: boolean;
  clientType: ClientType;
}

export default function FieldClient<T extends FieldValues>({
  form,
  name,
  title,
  showFileNumber,
  clientType,
}: Props<T>) {
  const [open, setOpen] = useState(false);

  const { status, data: allClients } = useQuery({
    queryKey: ["all-clients"],
    queryFn: getAllClients,
  });
  if (status === "pending") {
    return (
      <div className="flex space-y-2 flex-col">
        <Skeleton className="w-3/4 h-3" />
        <Skeleton className="w-full h-9" />
      </div>
    );
  }
  if (status === "error") {
    return <span className="text-destructive">Failed to get {title}s</span>;
  }
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex gap-2 items-center">
            <ButtonAddEditClient
              variant={"outline"}
              size={"icon-sm"}
              showFileNumber={showFileNumber}
              clientType={clientType}
            >
              <PlusIcon />
            </ButtonAddEditClient>
            <FormLabel className="capitalize">{title || "Sender"}</FormLabel>
          </div>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    type="button"
                    aria-expanded={open}
                    className="w-full justify-between"
                  >
                    {field.value.id ? (
                      <ChosenClientCommandItem
                        client={allClients.find(
                          (client) => client.id === field.value.id,
                        )}
                      />
                    ) : (
                      `Choose ${title}...`
                    )}
                    <ChevronsUpDownIcon className="opacity-50" />
                  </Button>
                </FormControl>
              }
            />

            <PopoverContent className="w-fit  p-0">
              <Command>
                <CommandInput
                  placeholder={`Search ${title}...`}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty className="space-y-3">
                    <span className="block">No such {title} found.</span>
                    <ButtonAddEditClient
                      showFileNumber={showFileNumber}
                      clientType={clientType}
                    >
                      Add it
                    </ButtonAddEditClient>
                  </CommandEmpty>
                  <CommandGroup>
                    {allClients.map((sender) => {
                      // eslint-disable-next-line @typescript-eslint/no-unused-vars
                      const { id, ...shreddedSender } = sender;
                      const value = (
                        Object.values(shreddedSender).filter(
                          Boolean,
                        ) as string[]
                      ).join(", ");
                      return (
                        <CommandItem
                          key={sender.id}
                          value={value}
                          onSelect={(currentValue) => {
                            console.log({ currentValue });
                            form.setValue(
                              name,
                              sender as FieldPathValue<T, typeof name>,
                            );
                            form.clearErrors(name);
                            setOpen(false);
                          }}
                        >
                          <CommandItemClient
                            client={sender}
                            isChecked={field.value?.id === sender.id}
                            className="p-0"
                          />
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
