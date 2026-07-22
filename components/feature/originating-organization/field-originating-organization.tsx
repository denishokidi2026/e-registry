/* eslint-disable @typescript-eslint/no-unused-vars */
import ButtonAddEditOriginatingOrganization from "@/components/feature/originating-organization/button-add-edit-originating-organization";
import {
  ChosenOriginatingOrganizationCommandItem,
  CommandItemOriginatingOrganization,
} from "@/components/feature/originating-organization/chosen-originating-organization-command-item";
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
  FormDescription,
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
import { useQuery } from "@tanstack/react-query";
import { ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import {
  FieldPath,
  FieldPathValue,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";
import { getAllOriginatingOrganizations } from "./action";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: FieldPath<T>;
  description?: string;
  title?: string;
  required?: boolean;
}

export default function FieldOriginatingOrganization<T extends FieldValues>({
  form,
  name,
  required,
  title,
  description,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { status, data: allOriginatingOrganizations } = useQuery({
    queryKey: ["all-originatingOrganizations"],
    queryFn: getAllOriginatingOrganizations,
  });
  if (status === "pending") {
    return (
      <div className="flex space-y-2 flex-col">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9" />
          <Skeleton className="w-1/4 h-4" />
        </div>
        <Skeleton className="w-full h-9" />
        <Skeleton className="w-3/4 h-3" />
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
      render={({ field, fieldState }) => (
        <FormItem>
          <div className="flex gap-2 items-center">
            <ButtonAddEditOriginatingOrganization
              variant={"outline"}
              size={"icon-sm"}
              initialValue={searchQuery}
              onOriginatingOrganizationAdded={(originatingOrganization) => {
                form.setValue(
                  name,
                  originatingOrganization as FieldPathValue<T, typeof name>,
                );
                setOpen(false);
              }}
            >
              <PlusIcon />
            </ButtonAddEditOriginatingOrganization>
            <FormLabel className="capitalize" required={required}>
              {title}
            </FormLabel>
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
                      <ChosenOriginatingOrganizationCommandItem
                        originatingOrganization={allOriginatingOrganizations.find(
                          (originatingOrganization) =>
                            originatingOrganization.id === field.value.id,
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
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty className="space-y-3">
                    <span className="block">No such {title} found.</span>
                    <ButtonAddEditOriginatingOrganization
                      initialValue={searchQuery}
                      onOriginatingOrganizationAdded={(
                        originatingOrganization,
                      ) => {
                        form.setValue(
                          name,
                          originatingOrganization as FieldPathValue<
                            T,
                            typeof name
                          >,
                        );
                        setOpen(false);
                      }}
                    >
                      Add it
                    </ButtonAddEditOriginatingOrganization>
                  </CommandEmpty>
                  <CommandGroup>
                    {allOriginatingOrganizations.map(
                      (originatingOrganization) => {
                        const { id, ...shreddedItem } = originatingOrganization;
                        const value = (
                          Object.values(shreddedItem).filter(
                            Boolean,
                          ) as string[]
                        ).join(", ");
                        return (
                          <CommandItem
                            key={originatingOrganization.id}
                            value={value}
                            onSelect={() => {
                              form.setValue(
                                name,
                                originatingOrganization as FieldPathValue<
                                  T,
                                  typeof name
                                >,
                              );
                              form.clearErrors(name);
                              setOpen(false);
                            }}
                          >
                            <CommandItemOriginatingOrganization
                              originatingOrganization={originatingOrganization}
                              isChecked={
                                field.value?.id === originatingOrganization.id
                              }
                              className="p-0"
                            />
                          </CommandItem>
                        );
                      },
                    )}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
