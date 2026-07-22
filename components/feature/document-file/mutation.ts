"use documentFile";

import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { upsertDocumentFile } from "./action";

export function useUpsertDocumentFileMutation() {
  const queryDocumentFile = useQueryClient();

  return useMutation({
    mutationFn: upsertDocumentFile,
    async onSuccess(data, variables) {
      const queryKey: QueryKey = ["all-documentFiles"];

      await Promise.all([queryDocumentFile.cancelQueries({ queryKey })]);

      queryDocumentFile.invalidateQueries({ queryKey: queryKey });

      toast.success("success", {
        description: !variables.id
          ? `${variables.fileClassification} added`
          : `${variables.fileClassification} updated`,
      });
    },
    onError(error, variables) {
      console.error(error);
      toast.error(`Failed to manipulate ${variables.fileClassification}`);
    },
  });
}
