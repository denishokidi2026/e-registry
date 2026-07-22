import { Button, ButtonProps } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCustomSearchParams } from "@/hooks/use-custom-search-param";
import { IncomingMailData } from "@/lib/types";
import {
  Edit3Icon,
  MoveUpRightIcon,
  PrinterIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import DialogDeleteIncomingMail from "./dialog-delete-incoming-mail";
import FormAddEditIncomingMail from "./form-add-edit-incoming-mail";

interface Props extends ButtonProps {
  incomingMail: IncomingMailData;
}

export default function DropDownMenuIncomingMail({
  incomingMail,
  ...props
}: Props) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const { getNavigationLinkWithPathnameWithoutUpdate } =
    useCustomSearchParams();
  const url = getNavigationLinkWithPathnameWithoutUpdate(
    `/incoming-mail/${incomingMail.id}`,
  );
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button {...props} />} />
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Action</DropdownMenuLabel>
            <DropdownMenuItem
              render={
                <Link href={url} className={""}>
                  <MoveUpRightIcon /> View
                </Link>
              }
            />
            <DropdownMenuItem>
              <SendIcon /> Dispatch
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuGroup>
            <DropdownMenuLabel>Secondary action</DropdownMenuLabel>
            <DropdownMenuItem disabled>
              <PrinterIcon /> Print
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setOpenEdit(true)}>
              <Edit3Icon /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onClick={() => setOpenDelete(true)}
            >
              <Trash2Icon /> Delete
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <FormAddEditIncomingMail
        incomingMail={incomingMail}
        open={openEdit}
        setOpen={setOpenEdit}
      />
      <DialogDeleteIncomingMail
        incomingMail={incomingMail}
        open={openDelete}
        setOpen={setOpenDelete}
      />
    </>
  );
}
