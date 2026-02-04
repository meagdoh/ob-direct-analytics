import { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor: string;
}

export function MetricCard({ title, value, change, changeType, icon: Icon, iconColor }: MetricCardProps) {
  const changeColors = {
    positive: "text-green-600",
    negative: "text-red-600",
    neutral: "text-gray-600",
  };

  return (
    <Card className="p-3 active:scale-[0.98] transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-bold mb-0.5">{value}</p>
          {change && (
            <p className={`text-[10px] font-medium ${changeColors[changeType || "neutral"]}`}>{change}</p>
          )}
        </div>
        <div
          className="size-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon className="size-5" style={{ color: iconColor }} />
        </div>
      </div>
    </Card>
  );
}