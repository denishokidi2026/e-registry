import { ClientData } from "@/lib/types";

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
      <div className="text-muted-foreground flex items-center flex-wrap *:text-xs">
        <span> {title}</span>
        {clientType !== "RECEIVER" && (
          <div className="flex flex-wrap items-center">
            · {contact || email}
          </div>
        )}
      </div>
    </div>
  );
}
