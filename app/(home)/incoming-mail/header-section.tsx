"use client";

import { useIncomingMailHeaderSectionQuery } from "@/components/feature/incoming-mail/query";
import ErrorContainer from "@/components/query-container/error-container";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MailHeaderSection } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";
import {
  CheckIcon,
  FileTextIcon,
  LucideIcon,
  RotateCwIcon,
} from "lucide-react";

interface Props {
  initialData: MailHeaderSection;
}
export default function IncomingMailHeaderSection({ initialData }: Props) {
  const query = useIncomingMailHeaderSectionQuery(initialData);
  const { status, data: headerSection } = query;
  if (!headerSection.allMails) return null;

  const { completedDispatch, pendingDispatch, allMails } = headerSection;

  const cardItems: {
    cardType: "all" | "completed" | "pending";
    title: string;
    description: string;
    count: number;
    icon: LucideIcon;
  }[] = [
    {
      cardType: "all",
      title: "All incoming mails",
      description: "in total",
      count: allMails,
      icon: FileTextIcon,
    },
    {
      cardType: "completed",
      title: "Completed Dispatches",
      count: completedDispatch,
      icon: CheckIcon,
      description: "dispatched",
    },
    {
      cardType: "pending",
      title: "Pending Dispatches",
      count: pendingDispatch,
      icon: RotateCwIcon,
      description: "pending dispatch",
    },
  ];
  if (status === "error")
    return (
      <ErrorContainer
        errorMessage="Failed to fetch incoming mail summary"
        query={query}
      />
    );
  return (
    <div className=" grid sm:grid-cols-2 md:grid-cols-3 gap-3">
      {cardItems.map(({ cardType, title, count, icon, description }) => {
        const Icon = icon;
        return (
          <Card
            key={cardType}
            className={cn(
              cardType === "completed"
                ? "bg-green-200/50"
                : cardType === "pending"
                  ? "bg-amber-200/50"
                  : "",
            )}
          >
            <CardHeader className="gap-2 flex items-center">
              <span
                className={cn(
                  " rounded-full size-8 flex items-center justify-center p-0.5",
                  cardType === "completed"
                    ? "bg-green-200"
                    : cardType === "pending"
                      ? "bg-amber-200"
                      : "bg-secondary",
                )}
              >
                <Icon className="size-4" />
              </span>{" "}
              <div>
                <CardTitle>{title}</CardTitle>
                {/* <CardDescription>As of January </CardDescription> */}
              </div>
            </CardHeader>
            <CardFooter className="text-xl items-center gap-1.5 font-serif slashed-zero">
              <span>{formatNumber(count)}</span>{" "}
              <span className="text-sm  text-muted-foreground">{`incoming mail${count === 1 ? "" : "s"} ${description}`}</span>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}

export function IncomingMailHeaderSectionSkeleton() {
  return (
    <div>
      <Skeleton className="size-32" />
    </div>
  );
}
