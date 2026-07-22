import { FolderIcon, LucideIcon } from "lucide-react";
import { DocumentFileType } from "./generated/prisma/enums";

export const allDocumentFileTypes = Object.values(DocumentFileType);
export const documentFileTypes: Record<
  DocumentFileType,
  { title: string; icon: LucideIcon; className: string }
> = {
  CONFIDENTIAL: {
    title: "Confidential",
    icon: FolderIcon,
    className: "fill-pink-500/50 text-pink-500 size-5",
  },
  PERSONAL: {
    title: "Personal",
    icon: FolderIcon,
    className: "fill-green-500/50 text-green-500 size-5",
  },
  OPEN: {
    title: "Open",
    icon: FolderIcon,
    className: "fill-yellow-500/50 text-yellow-500 size-5",
  },
  SUBJECT: {
    title: "Subject",
    icon: FolderIcon,
    className: "fill-blue-500/50 text-blue-500 size-5",
  },
  FLIMSY: {
    title: "Flimsy",
    icon: FolderIcon,
    className: "fill-purple-500/50 text-purple-500 size-5",
  },
};
