import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { removeMedia } from "./action";

const queryKey: QueryKey = [""];

export function useDeleteMediaMutation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: removeMedia,
    onSuccess: async (data, variables) => {
      const queryKey2: QueryKey = ["incoming-mails", variables.documentId];

      await Promise.all([
        await queryClient.cancelQueries({ queryKey }),
        await queryClient.cancelQueries({ queryKey: queryKey2 }),
      ]);

      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: queryKey2 });

      // Return a context with the previous state to rollback in case of error
      toast.success("Success", {
        description: "Media deleted successfully",
      });
    },
    onError(error, variables, context) {
      console.error(error);
      toast.error("Failed", {
        description: "Something went wrong. Please try again.",
      });
    },
  });

  return mutation;
}
