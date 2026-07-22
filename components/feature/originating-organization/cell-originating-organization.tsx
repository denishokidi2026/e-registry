import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { OriginatingOrganization } from "@/lib/generated/prisma/client";
import { MailIcon, PhoneIcon, UserIcon } from "lucide-react";
import Link from "next/link";

interface Props {
  originatingOrganization: OriginatingOrganization;
}
export default function CellOriginatingOrganization({
  originatingOrganization,
}: Props) {
  const { name, postalAddress, contact, email } = originatingOrganization;
  return (
    <div>
      <HoverCard>
        <HoverCardTrigger>
          <span className="underline capitalize max-w-2xs line-clamp-2 text-wrap decoration-dotted underline-offset-3">
            {name.toLocaleLowerCase()}
          </span>
        </HoverCardTrigger>
        <HoverCardContent>
          <CardHeader>
            <CardTitle className="text-sm tracking-tight font-bold uppercase">
              Originating body/ user
            </CardTitle>

            <CardDescription className="text-sm">{name}</CardDescription>
            <CardDescription className="text-sm">
              {postalAddress}
            </CardDescription>
            {(contact || email) && (
              <>
                {" "}
                <Marker variant={"separator"} className="my-3">
                  <MarkerContent className="flex">
                    <MarkerIcon>
                      <UserIcon />
                    </MarkerIcon>{" "}
                    Contact info
                  </MarkerContent>
                </Marker>
                {contact && (
                  <Link
                    href={`tel:${contact}`}
                    className="underline hover:text-blue-500  group/contact"
                  >
                    <PhoneIcon className="inline mr-1 size-4 group-hover/contact:fill-blue-500/50" />
                    {contact}
                  </Link>
                )}
                {email && (
                  <Link
                    href={`mailto:${email}`}
                    className="underline hover:text-blue-500 group/email"
                  >
                    <MailIcon className="inline mr-1 size-4 group-hover/email:fill-blue-500/50" />
                    {email}
                  </Link>
                )}
              </>
            )}
          </CardHeader>
        </HoverCardContent>
      </HoverCard>
      <div className="text-muted-foreground text-xs">{postalAddress}</div>
    </div>
  );
}
