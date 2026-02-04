import { MessageSquare, Users, Workflow, Sparkles, Clock } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface SurveyNudgeProps {
  title: string;
  question: string;
  trigger: string;
  rationale: string;
  responseRate: number;
  avgResponseTime: string;
  topResponses?: { text: string; percentage: number }[];
  timing: string;
}

const iconMap = {
  "After first plan": Sparkles,
  "After 2-3 plans": Users,
  "Day 10-14": Workflow,
  "Before day 30": MessageSquare,
};

export function SurveyNudge({
  title,
  question,
  trigger,
  rationale,
  responseRate,
  avgResponseTime,
  topResponses,
  timing,
}: SurveyNudgeProps) {
  const Icon = iconMap[timing as keyof typeof iconMap] || MessageSquare;

  return (
    <Card className="p-4 active:scale-[0.98] transition-all border-l-4 border-l-blue-500">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="size-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Icon className="size-4 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1">{title}</h3>
            <p className="text-xs text-muted-foreground italic leading-snug">"{question}"</p>
          </div>
        </div>

        <Badge variant="outline" className="text-xs">
          <Clock className="size-3 mr-1" />
          {timing}
        </Badge>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-[10px] text-muted-foreground mb-0.5">Response</div>
            <div className="text-lg font-bold text-blue-600">{responseRate}%</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-[10px] text-muted-foreground mb-0.5">Avg Time</div>
            <div className="text-lg font-bold text-green-600">{avgResponseTime}</div>
          </div>
        </div>

        {/* Trigger */}
        <div className="space-y-1">
          <div className="text-[10px] font-medium text-muted-foreground">TRIGGER</div>
          <p className="text-xs bg-amber-50 border border-amber-200 rounded p-2 leading-snug">{trigger}</p>
        </div>

        {/* Rationale */}
        <div className="space-y-1">
          <div className="text-[10px] font-medium text-muted-foreground">RATIONALE</div>
          <p className="text-xs text-muted-foreground leading-snug">{rationale}</p>
        </div>

        {/* Top Responses */}
        {topResponses && topResponses.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-[10px] font-medium text-muted-foreground">TOP RESPONSES</div>
            {topResponses.map((response, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium truncate">{response.text}</span>
                  <span className="font-bold text-blue-600 ml-2 shrink-0">{response.percentage}%</span>
                </div>
                <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                    style={{ width: `${response.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}