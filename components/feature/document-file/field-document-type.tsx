import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { allDocumentFileTypes, documentFileTypes } from "@/lib/enums";
import { DocumentFileSchema } from "@/lib/validation";
import { UseFormReturn } from "react-hook-form";

interface Props {
  form: UseFormReturn<DocumentFileSchema>;
}
export default function FieldDocumentFileType({ form }: Props) {
  return (
    <FormField
      control={form.control}
      name="fileType"
      render={({ field }) => (
        <FormItem>
          <FormLabel required>Document File Type</FormLabel>
          <Select onValueChange={field.onChange} value={field.value!}>
            <SelectTrigger className="w-full">
              <FormControl>
                <SelectValue
                  placeholder={"Please choose a document File Type"}
                  className="w-full"
                />
              </FormControl>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Allowed DocumentFileTypes</SelectLabel>
                {allDocumentFileTypes.map((documentFileType) => {
                  const { title } = documentFileTypes[documentFileType];
                  return (
                    <SelectItem key={documentFileType} value={documentFileType}>
                      {title}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
