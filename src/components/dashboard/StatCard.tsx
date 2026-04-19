import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  delta?: string;
  tone?: "default" | "success" | "warning";
  className?: string;
}

export const StatCard = ({ label, value, icon: Icon, delta, tone = "default", className }: StatCardProps) => {
  const toneClasses = {
    default: "text-primary bg-secondary",
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
  } as const;

  return (
    <Card className={cn("p-6 border-border/60 hover:shadow-card transition-shadow", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{value}</p>
          {delta && <p className="mt-1 text-xs text-success font-medium">{delta}</p>}
        </div>
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
};
