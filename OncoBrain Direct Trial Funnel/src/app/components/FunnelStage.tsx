import { ArrowRight, TrendingDown } from "lucide-react";
import { Card } from "./ui/card";

interface FunnelStageProps {
  name: string;
  users: number;
  totalUsers: number;
  previousUsers?: number;
  color: string;
  index: number;
}

export function FunnelStage({ name, users, totalUsers, previousUsers, color, index }: FunnelStageProps) {
  const conversionRate = totalUsers > 0 ? (users / totalUsers) * 100 : 0;
  const dropOffRate = previousUsers && previousUsers > 0 ? ((previousUsers - users) / previousUsers) * 100 : 0;
  const width = conversionRate;

  return (
    <div className="relative mb-3">
      <Card
        className="relative overflow-hidden transition-all active:scale-[0.98]"
        style={{
          background: `linear-gradient(135deg, ${color}15 0%, ${color}25 100%)`,
          borderLeft: `4px solid ${color}`,
        }}
      >
        <div className="p-3">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-1.5 py-0.5 rounded bg-background/50 font-medium shrink-0">{index}</span>
                <span className="font-semibold text-sm leading-tight">{name}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold">{users.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">users</span>
            </div>
            
            <div className="text-right">
              <div className="text-sm font-bold" style={{ color }}>
                {conversionRate.toFixed(1)}%
              </div>
              {previousUsers && dropOffRate > 0 && (
                <div className="flex items-center gap-1 text-xs text-red-600">
                  <TrendingDown className="size-3" />
                  {dropOffRate.toFixed(0)}%
                </div>
              )}
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="mt-2 h-1.5 bg-background/50 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${width}%`, backgroundColor: color }}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}