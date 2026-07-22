import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { IncomingMailData } from "@/lib/types";
import { formatDate } from "date-fns";

interface Props {
  incomingMail: IncomingMailData;
}
export default function CellDocument({ incomingMail }: Props) {
  const {
    sender,
    receiver,
    document: {
      subject,
      fileClassification,
      addressee,
      dateOnLetter,
      dateReceived,
      originatingOrganization,
      issue,
    },
  } = incomingMail;
  return (
    <div>
      <HoverCard>
        <HoverCardTrigger>
          <span className="underline capitalize max-w-2xs line-clamp-2 text-wrap decoration-dotted underline-offset-3">
            {subject.toLocaleLowerCase()}
          </span>
        </HoverCardTrigger>
        <HoverCardContent className={"space-y-2"}>
          <CardHeader className="gap-0 border-b">
            <CardTitle className="uppercase line-clamp-2">{subject}</CardTitle>
            <CardDescription>{fileClassification}</CardDescription>
          </CardHeader>

          <p className="text-justify hyphens-auto ">
            This mail was written by {originatingOrganization?.name} on{" "}
            <strong>{formatDate(dateOnLetter, "PPPP")}</strong> and addressed to{" "}
            {addressee?.user.title},{" "}
            <strong>{addressee?.user.name || "Unknown"}</strong> concerning{" "}
            <q className="capitalize">{subject.toLowerCase()}.</q> The mail was
            delivered by {sender.user.title}, {sender.user.name}.
          </p>
          <p className="text-justify hyphens-auto ">
            <strong className="capitalize">{receiver.user.title}</strong>{" "}
            {receiver.user.name} received it on{" "}
            {formatDate(dateReceived, "PPPP")}.
          </p>
          {issue && (
            <div>
              <Marker variant={"separator"}>
                <MarkerContent>Distinct issue</MarkerContent>
              </Marker>
              <p className="text-justify hyphens-auto ">{issue}</p>
            </div>
          )}
        </HoverCardContent>
      </HoverCard>
      <div className="text-muted-foreground text-xs">{fileClassification}</div>
    </div>
  );
}
