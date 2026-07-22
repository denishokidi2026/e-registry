"use originatingOrganization";

import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { upsertOriginatingOrganization } from "./action";

export function useUpsertOriginatingOrganizationMutation() {
  const queryOriginatingOrganization = useQueryClient();

  return useMutation({
    mutationFn: upsertOriginatingOrganization,
    async onSuccess(data, variables) {
      const queryKey: QueryKey = ["all-originatingOrganizations"];

      await Promise.all([
        queryOriginatingOrganization.cancelQueries({ queryKey }),
      ]);

      queryOriginatingOrganization.invalidateQueries({ queryKey: queryKey });

      toast.success("success", {
        description: !variables.id
          ? `${variables.name} added`
          : `${variables.name} updated`,
      });
    },
    onError(error, variables) {
      console.error(error);
      toast.error(`Failed to manipulate ${variables.name}`);
    },
  });
}
