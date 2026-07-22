"use client";

import { IncomingMailData } from "@/lib/types";
import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteIncomingMail, upsertIncomingMail } from "./action";
const queryKey: QueryKey = ["incoming-mails"];
const queryKey2: QueryKey = ["header-section-incoming-mails"];

export function useUpsertIncomingMailMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertIncomingMail,
    async onSuccess(data, variables) {
      await Promise.all([
        await queryClient.cancelQueries({ queryKey }),
        await queryClient.cancelQueries({ queryKey: queryKey2 }),
      ]);

      queryClient.invalidateQueries({ queryKey: queryKey });
      queryClient.invalidateQueries({ queryKey: queryKey2 });

      toast.success("success", {
        description: !variables.input.id
          ? "Incoming Mail added"
          : "Incoming Mail updated",
      });
    },
    onError(error) {
      console.error(error);
      toast.error("Failed to manipulate incoming Mail");
    },
  });
}

export function useUndoIncomingMailDeletionMutation(previousId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertIncomingMail,
    async onMutate(variables, context) {
      await Promise.all([
        await queryClient.cancelQueries({ queryKey }),
        await queryClient.cancelQueries({ queryKey: queryKey2 }),
      ]);
      queryClient.setQueryData<IncomingMailData[]>(queryKey, (oldData) => {
        if (!oldData) return;
        return [variables.input as IncomingMailData, ...oldData].filter(
          (i) => i.id !== previousId,
        );
      });
      return context;
    },
    async onSuccess() {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: queryKey2 });

      toast.success("success", {
        description: "Incoming Mail restored",
      });
    },
    onError(error) {
      console.error(error);
      toast.error("Failed to restore deleted incoming Mail");
    },
  });
}

export function useDeleteIncomingMailMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteIncomingMail,
    async onSuccess() {
      await Promise.all([
        await queryClient.cancelQueries({ queryKey }),
        await queryClient.cancelQueries({ queryKey: queryKey2 }),
      ]);

      queryClient.invalidateQueries({ queryKey: queryKey });
      queryClient.invalidateQueries({ queryKey: queryKey2 });
    },
    onError(error) {
      console.error(error);
      toast.error("Failed to delete incoming Mail");
    },
  });
}
