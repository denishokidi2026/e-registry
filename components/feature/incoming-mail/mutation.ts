"use client";

import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { upsertIncomingMail } from "./action";

export function useUpsertIncomingMailMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertIncomingMail,
    async onSuccess(data, variables) {
      const queryKey: QueryKey = ["incoming-mails"];

      await Promise.all([queryClient.cancelQueries({ queryKey })]);

      queryClient.invalidateQueries({ queryKey: queryKey });

      toast.success("success", {
        description: !variables.id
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
