import {
  getAllIncomingMails,
  incomingMailHeaderSection,
} from "@/components/feature/incoming-mail/action";
import ListOfIncomingMails from "@/components/feature/incoming-mail/list-of-incoming-mails";
import { Metadata } from "next";
import { Suspense } from "react";
import IncomingMailHeaderSection, {
  IncomingMailHeaderSectionSkeleton,
} from "./header-section";

export const metadata: Metadata = { title: "Incoming mails" };

export default async function Page() {
  const [incomingMails, headerSection] = await Promise.all([
    await getAllIncomingMails(),
    await incomingMailHeaderSection(),
  ]);
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl tracking-tight uppercase font-bold">
        List of Incoming Mails
      </h1>
      <Suspense fallback={<IncomingMailHeaderSectionSkeleton />}>
        <IncomingMailHeaderSection initialData={headerSection} />
      </Suspense>
      <ListOfIncomingMails initialData={incomingMails} />
    </div>
  );
}
