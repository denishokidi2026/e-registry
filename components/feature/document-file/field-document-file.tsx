/* eslint-disable @typescript-eslint/no-unused-vars */
import ButtonAddEditDocumentFile from "@/components/feature/document-file/button-add-edit-document-file";
import {
  ChosenDocumentFileCommandItem,
  CommandItemDocumentFile,
} from "@/components/feature/document-file/chosen-document-file-command-item";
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
import { getAllDocumentFiles } from "./action";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: FieldPath<T>;
  description?: string;
  title?: string;
  placeholder?: string;
  required?: boolean;
}

export default function FieldDocumentFile<T extends FieldValues>({
  form,
  name,
  title,
  placeholder,
  required,
  description,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { status, data: allDocumentFiles } = useQuery({
    queryKey: ["all-documentFiles"],
    queryFn: getAllDocumentFiles,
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
            <ButtonAddEditDocumentFile
              variant={"outline"}
              size={"icon-sm"}
              initialValue={searchQuery}
              onDocumentFileAdded={(documentFile) => {
                form.setValue(
                  name,
                  documentFile as FieldPathValue<T, typeof name>,
                );
                setOpen(false);
              }}
            >
              <PlusIcon />
            </ButtonAddEditDocumentFile>
            <FormLabel className="capitalize" required={required}>
              {title || "Sender"}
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
                      <ChosenDocumentFileCommandItem
                        documentFile={allDocumentFiles.find(
                          (documentFile) => documentFile.id === field.value.id,
                        )}
                      />
                    ) : (
                      placeholder || `Choose ${title}...`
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
                    <ButtonAddEditDocumentFile
                      initialValue={searchQuery}
                      onDocumentFileAdded={(documentFile) => {
                        form.setValue(
                          name,
                          documentFile as FieldPathValue<T, typeof name>,
                        );
                        setOpen(false);
                      }}
                    >
                      Add it
                    </ButtonAddEditDocumentFile>
                  </CommandEmpty>
                  <CommandGroup>
                    {allDocumentFiles.map((documentFile) => {
                      const {
                        id,
                        fileLocation,
                        fileLocationId,
                        ...shreddedUser
                      } = documentFile;
                      const value = (
                        Object.values(shreddedUser).filter(Boolean) as string[]
                      ).join(", ");
                      return (
                        <CommandItem
                          key={documentFile.id}
                          value={value}
                          onSelect={(currentValue) => {
                            form.setValue(
                              name,
                              documentFile as FieldPathValue<T, typeof name>,
                            );
                            form.clearErrors(name);
                            setOpen(false);
                          }}
                        >
                          <CommandItemDocumentFile
                            documentFile={documentFile}
                            isChecked={field.value?.id === documentFile.id}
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
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
