import { IncomingMailData } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { getAllIncomingMails } from "./action";

export function useAllIncomingMailsQuery(initialData: IncomingMailData[]) {
  return useQuery({
    queryKey: ["incoming-mails"],
    queryFn: getAllIncomingMails,
    initialData,
  });
}
