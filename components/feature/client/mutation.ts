"use client";

import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { upsertClient } from "./action";

export function useUpsertClientMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertClient,
    async onSuccess(data, variables) {
      const queryKey: QueryKey = ["all-clients"];

      await Promise.all([queryClient.cancelQueries({ queryKey })]);

      queryClient.invalidateQueries({ queryKey: queryKey });

      toast.success("success", {
        description: !variables.id
          ? `${variables.clientType} added`
          : `${variables.clientType} updated`,
      });
    },
    onError(error, variables) {
      console.error(error);
      toast.error(`Failed to manipulate ${variables.clientType}`);
    },
  });
}
