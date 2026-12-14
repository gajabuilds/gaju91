import { Badge } from "@/components/ui/badge";

interface WorkBadgeProps {
  badge: "client" | "personal";
}

export function WorkBadge({ badge }: WorkBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={`text-xs font-medium ${
        badge === "client"
          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
          : "bg-violet-500/10 text-violet-600 dark:text-violet-400"
      }`}
    >
      {badge === "client" ? "Client" : "Personal"}
    </Badge>
  );
}
