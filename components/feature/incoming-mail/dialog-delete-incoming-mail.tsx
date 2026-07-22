"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import LoadingButton from "@/components/ui/loading-button";
import { IncomingMailData } from "@/lib/types";
import { IncomingMailSchema } from "@/lib/validation";
import { TrashIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteIncomingMailMutation,
  useUndoIncomingMailDeletionMutation,
} from "./mutation";

interface Props {
  incomingMail: IncomingMailData;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function DialogDeleteIncomingMail({
  incomingMail,
  open,
  setOpen,
}: Props) {
  const { isPending, mutate } = useDeleteIncomingMailMutation();
  const undoMutation = useUndoIncomingMailDeletionMutation(incomingMail.id);

  const onDelete = () =>
    mutate(incomingMail.id, {
      onSuccess: (data) => {
        setOpen(false);
        const id = toast.info(
          `Deleting Incoming Mail with subject ${data.document.subject}.`,
          {
            action: {
              label: "Undo action",
              onClick: async () => {
                toast.info("Restoring the incoming mail", { id });
                try {
                  undoMutation.mutate(
                    { ...data, id: "" } as IncomingMailSchema,
                    {
                      onSuccess: () => setOpen(false),
                    },
                  );
                } catch {
                  toast.error("Failed to delete", { id });
                }
              },
            },
          },
        );
      },
    });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className={"shimmer"}>
            <TrashIcon className="inline mr-2" />
            Delete this incoming mail?
          </DialogTitle>
        </DialogHeader>
        <DialogDescription>
          You are requesting to delete this incoming mail with subject;{" "}
          <strong>{incomingMail.document.subject}.</strong> Please note that
          this action is irreversible. Proceed with caution
        </DialogDescription>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <LoadingButton
            loading={isPending}
            variant={"destructive"}
            onClick={onDelete}
          >
            Delete
          </LoadingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
