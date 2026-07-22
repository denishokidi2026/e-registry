import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { OriginatingOrganizationData } from "@/lib/types";
import { cn, getColorsFromText, getNameInitials } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface Props {
  originatingOrganization: OriginatingOrganizationData | undefined;
  isChecked: boolean;
  avatarSize?: string;
  className?: string;
}
export function CommandItemOriginatingOrganization({
  originatingOrganization,
  isChecked,
  avatarSize = "45px",
  className,
}: Props) {
  if (!originatingOrganization) {
    return null;
  }
  const { name, contact, postalAddress } = originatingOrganization;
  const { color2: BG_GRADIENT } = getColorsFromText(name);

  return (
    <Item className={cn("w-full", className)}>
      <ItemMedia>
        <Avatar
          style={
            {
              "--avatar-size": avatarSize,
              "--bg-gradient": BG_GRADIENT,
            } as React.CSSProperties
          }
          className="size-(--avatar-size)"
        >
          <AvatarImage src={undefined} alt="originatingOrganization profile" />
          <AvatarFallback className="bg-radial to-(--bg-gradient) from-(--bg-gradient)/50 text-(--bg-gradient) text-xl font-bold">
            {getNameInitials(name)}
          </AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{postalAddress}</ItemDescription>
      </ItemContent>
      <ItemActions>
        {isChecked && <CheckIcon className="text-success" />}
      </ItemActions>
    </Item>
  );
}

export function ChosenOriginatingOrganizationCommandItem({
  originatingOrganization,
}: {
  originatingOrganization: OriginatingOrganizationData | undefined;
}) {
  if (!originatingOrganization) return null;
  const { name } = originatingOrganization;
  return (
    <div className="flex max-w-md justify-between gap-2 items-center">
      <p className="line-clamp-1 text-ellipsis">{name}</p>
    </div>
  );
}
