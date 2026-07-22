import { IncomingMailData, MailHeaderSection } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { getAllIncomingMails, incomingMailHeaderSection } from "./action";

export function useAllIncomingMailsQuery(initialData: IncomingMailData[]) {
  return useQuery({
    queryKey: ["incoming-mails"],
    queryFn: getAllIncomingMails,
    initialData,
  });
}

export function useIncomingMailHeaderSectionQuery(
  initialData: MailHeaderSection,
) {
  return useQuery({
    queryKey: ["header-section-incoming-mails"],
    queryFn: incomingMailHeaderSection,
    initialData,
  });
}
