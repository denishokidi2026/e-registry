"use client";

import { SenderData } from "@/lib/types";
import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { upsertSender } from "./action";

export function useUpsertSenderMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertSender,
    async onSuccess(data, variables) {
      const queryKey: QueryKey = [
        "all-senders",
          ];      

      await Promise.all([
        queryClient.cancelQueries({ queryKey }),
      ]);     

      queryClient.invalidateQueries({ queryKey: queryKey });

      toast.success("success", {
        description: !variables.id ? "Sender added" : "Sender updated",
      });
    },
    onError(error) {
      console.error(error);
      toast.error("Failed to manipulate sender");
    },
  });
}