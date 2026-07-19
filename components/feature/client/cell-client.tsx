import { ClientData } from "@/lib/types";
import { DotIcon } from "lucide-react";

interface Props {
  client: ClientData;
}

export default function CellClient({ client }: Props) {
  const {
    clientType,
    user: { name, contact, email, title },
  } = client;

  return (
    <div>
      <div>{name}</div>
      <div className="text-muted-foreground flex items-center flex-wrap text-xs">
        {title}
        {clientType !== "RECEIVER" && (
          <div className="flex flex-wrap items-center">
            <DotIcon /> {contact || email}
          </div>
        )}
      </div>
    </div>
  );
}
