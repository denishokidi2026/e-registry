import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ClientData } from "@/lib/types";
import { cn, getColorsFromText, getNameInitials } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface Props {
  client: ClientData | undefined;
  isChecked: boolean;
  avatarSize?: string;
  className?: string;
}
export function CommandItemClient({
  client,
  isChecked,
  avatarSize = "45px",
  className,
}: Props) {
  if (!client) {
    return null;
  }
  const {
    user: { name, title },
  } = client;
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
          <AvatarImage src={undefined} alt="client profile" />
          <AvatarFallback className="bg-radial to-(--bg-gradient) from-(--bg-gradient)/50 text-(--bg-gradient) text-xl font-bold">
            {getNameInitials(name)}
          </AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{title}</ItemDescription>
      </ItemContent>
      <ItemActions>
        {isChecked && <CheckIcon className="text-success" />}
      </ItemActions>
    </Item>
  );
}

export function ChosenClientCommandItem({
  client,
}: {
  client: ClientData | undefined;
}) {
  if (!client) return null;
  const { user } = client;
  return (
    <div className="flex max-w-md justify-between gap-2 items-center">
      <p className="line-clamp-1 text-ellipsis">{user.name}</p>
    </div>
  );
}
