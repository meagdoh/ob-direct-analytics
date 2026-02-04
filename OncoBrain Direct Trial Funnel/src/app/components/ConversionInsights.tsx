import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertCircle, CheckCircle, TrendingUp, Clock } from "lucide-react";
import { Progress } from "./ui/progress";
import { InfoTooltip } from "./InfoTooltip";

interface ConversionBarrier {
  barrier: string;
  impact: "high" | "medium" | "low";
  affectedUsers: number;
  suggestion: string;
}

const barriers: ConversionBarrier[] = [
  {
    barrier: "Pricing concerns",
    impact: "high",
    affectedUsers: 127,
    suggestion: "Offer flexible payment plans or tiered pricing",
  },
  {
    barrier: "Integration complexity",
    impact: "high",
    affectedUsers: 98,
    suggestion: "Provide white-glove onboarding for key accounts",
  },
  {
    barrier: "Need more features",
    impact: "medium",
    affectedUsers: 76,
    suggestion: "Highlight roadmap and gather feature priorities",
  },
  {
    barrier: "Approval required",
    impact: "medium",
    affectedUsers: 54,
    suggestion: "Create ROI calculators and admin resources",
  },
  {
    barrier: "Evaluating alternatives",
    impact: "low",
    affectedUsers: 32,
    suggestion: "Provide competitive analysis and differentiation docs",
  },
];

const successMetrics = [
  { label: "Users with 5+ plans", value: 68, target: 75, color: "#10b981" },
  { label: "Daily active (week 2+)", value: 54, target: 60, color: "#3b82f6" },
  { label: "Shared treatment plan", value: 42, target: 50, color: "#f59e0b" },
  { label: "Referred colleague", value: 28, target: 40, color: "#8b5cf6" },
];

export function ConversionInsights() {
  const impactColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    low: "bg-blue-100 text-blue-700 border-blue-200",
  };

  return (
    <div className="space-y-4">
      {/* Conversion Barriers */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="size-4 text-red-600" />
          <h3 className="font-semibold text-sm">Conversion Barriers</h3>
          <InfoTooltip content="Based on open-ended survey responses. High-impact barriers affect the most users and should be prioritized. Suggestions are data-driven recommendations to address each barrier." />
        </div>
        <p className="text-xs text-muted-foreground mb-3">From "What would make this a must-have?"</p>
        <div className="space-y-3">
          {barriers.map((barrier, idx) => (
            <div key={idx} className="border rounded-lg p-3 active:scale-[0.98] transition-all">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1 leading-tight">{barrier.barrier}</div>
                  <Badge className={`text-[10px] ${impactColors[barrier.impact]}`}>{barrier.impact}</Badge>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-bold text-red-600">{barrier.affectedUsers}</div>
                  <div className="text-[10px] text-muted-foreground">users</div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-snug">{barrier.suggestion}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Success Indicators */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="size-4 text-green-600" />
          <h3 className="font-semibold text-sm">Success Indicators</h3>
          <InfoTooltip content="Leading indicators of trial-to-paid conversion. Users hitting these targets are 3-5x more likely to convert. Gray line shows the target threshold for each metric." />
        </div>
        <div className="space-y-3">
          {successMetrics.map((metric, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">{metric.label}</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold" style={{ color: metric.color }}>
                    {metric.value}%
                  </span>
                  <span className="text-muted-foreground">/ {metric.target}%</span>
                </div>
              </div>
              <div className="relative h-2 bg-muted/30 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                />
                <div
                  className="absolute top-0 h-2 w-0.5 bg-gray-400"
                  style={{ left: `${metric.target}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Metrics */}
      <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <TrendingUp className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm mb-1">Trial → Paid Expected</h4>
            <div className="text-2xl font-bold text-blue-600 mb-1">32-38%</div>
            <p className="text-xs text-blue-700 leading-snug">
              Based on engagement and barrier mitigation
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-full bg-green-600 flex items-center justify-center shrink-0">
            <Clock className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm mb-1">Avg Time to Value</h4>
            <div className="text-2xl font-bold text-green-600 mb-1">2.4 days</div>
            <p className="text-xs text-green-700 leading-snug">
              From signup to first treatment plan
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}