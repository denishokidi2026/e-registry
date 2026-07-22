import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { documentFileTypes } from "@/lib/enums";
import { DocumentFileData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface Props {
  documentFile: DocumentFileData | undefined;
  isChecked: boolean;
  className?: string;
}
export function CommandItemDocumentFile({
  documentFile,
  isChecked,
  className,
}: Props) {
  if (!documentFile) {
    return null;
  }
  const { fileLocation, fileClassification, fileType } = documentFile;
  const { className: iconClassName, icon, title } = documentFileTypes[fileType];
  const Icon = icon;
  return (
    <Item className={cn("w-full items-center", className)}>
      <ItemMedia variant={"icon"}>
        <Icon className={iconClassName} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{fileClassification}</ItemTitle>
        <ItemDescription className="text-xs">
          {`${title} file`}
        </ItemDescription>{" "}
        <ItemDescription className="text-xs line-clamp-1">
          {`${fileLocation?.location ? `${fileLocation.location}, ` : ""}${fileLocation?.row ? `${fileLocation.row}, ` : ""}${fileLocation?.column ? `${fileLocation.column} ` : ""}`}
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        {isChecked && <CheckIcon className="text-success" />}
      </ItemActions>
    </Item>
  );
}

export function ChosenDocumentFileCommandItem({
  documentFile,
}: {
  documentFile: DocumentFileData | undefined;
}) {
  if (!documentFile) return null;
  const { fileClassification, fileType } = documentFile;
  const { className: iconClassName, icon } = documentFileTypes[fileType];
  const Icon = icon;
  return (
    <div className="flex max-w-md justify-between gap-2 items-center">
      <p className="line-clamp-1 text-ellipsis">
        {" "}
        <Icon className={cn("inline mr-2", iconClassName)} />
        {fileClassification}
      </p>
    </div>
  );
}
