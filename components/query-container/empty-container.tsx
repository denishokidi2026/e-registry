import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";
import { LucideIcon, MessageSquareMoreIcon } from "lucide-react";

interface Props {
  title: string;
  icon?: LucideIcon;
  description?: string;
  required?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function EmptyContainer({
  title,
  description,
  required = false,
  icon: Icon = MessageSquareMoreIcon,
  className,
  children,
}: Props) {
  return (
    <Empty className={cn("", className)}>
      <Icon
        className={cn(
          "size-20 fill-accent text-accent-foreground",
          required &&
            "animate-bounce fill-primary/20 text-accent-foreground/50",
        )}
        strokeWidth={0.35}
      />
      <EmptyHeader>
        <EmptyTitle className={cn(required && "shimmer")}>{title}</EmptyTitle>
        <EmptyDescription className={cn(required && "shimmer")}>
          {description}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>{children} </EmptyContent>
    </Empty>
  );
}
