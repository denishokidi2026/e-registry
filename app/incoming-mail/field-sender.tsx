import { IncomingMailSchema } from "@/lib/validation";
import { useQuery } from "@tanstack/react-query";
import { UseFormReturn } from "react-hook-form";
import { getAllUsers } from "./action";
import { Skeleton } from "@/components/ui/skeleton";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import ButtonAddEditSender from "@/components/sender/button-add-edit-sender";
import { ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { ChosenUserCommandItem } from "@/components/sender/choosen-user-command-item";

export default function FieldSender({form}:{form: UseFormReturn<IncomingMailSchema>}){
  const [open,setOpen] =useState(false)
const {status,data:allUsers} = useQuery({
    queryKey:['all-users'],
    queryFn: getAllUsers
})
    if(status==='pending'){
        return <div className="flex flex-col">
            <Skeleton className="w-3/4 h-9"/>
            <Skeleton className="w-full h-9"/>
        </div>
    }
    if(status==='error'){
      return <span className="text-destructive">Failed to get senders</span>
    }
    return <FormField
    control={form.control}
    name="sender"
      render={({ field }) => (
        <FormItem>
          <div className="flex gap-2 items-center">
            <ButtonAddEditSender variant={"outline"} size={"icon-sm"}>
              <PlusIcon />
            </ButtonAddEditSender>
            <FormLabel>{ "Sender"}</FormLabel>
          </div>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger >
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  type="button"
                  aria-expanded={open}
                  className="w-full justify-between"
                >
                  {field.value ? (
                    <ChosenUserCommandItem 
                      user={allUsers.find(
                        (user) => user.id === field.value.id,
                      )}
                    />
                  ) : (
                    "Choose sender..."
                  )}
                  <ChevronsUpDownIcon className="opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-fit  p-0">
              <Command>
                <CommandInput
                  placeholder={ "Search sender..."}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty className="space-y-3">
                    <span className="block">No such sender found.</span>
                    <ButtonAddEditSender>Add it</ButtonAddEditSender>
                  </CommandEmpty>
                  <CommandGroup>
                    {senders.map((sender) => {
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
                          <CommandItemSender
                            sender={sender}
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
}

