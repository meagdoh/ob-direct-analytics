import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertTriangle, TrendingDown, Zap, Mail, MessageCircle, Bell } from "lucide-react";
import { Progress } from "./ui/progress";
import { InfoTooltip } from "./InfoTooltip";

interface DropOffPoint {
  stage: string;
  fromUsers: number;
  toUsers: number;
  dropOffRate: number;
  color: string;
  severity: "critical" | "high" | "medium";
}

interface NudgeStrategy {
  trigger: string;
  nudgeType: "email" | "in-app" | "sms";
  timing: string;
  message: string;
  expectedLift: number;
  currentPerformance: number;
}

const dropOffPoints: DropOffPoint[] = [
  {
    stage: "Onboarding → First Chat",
    fromUsers: 880,
    toUsers: 750,
    dropOffRate: 14.8,
    color: "#10b981",
    severity: "high",
  },
  {
    stage: "Chat → Enter Case",
    fromUsers: 750,
    toUsers: 680,
    dropOffRate: 9.3,
    color: "#f59e0b",
    severity: "medium",
  },
  {
    stage: "Enter Case → Upload Files",
    fromUsers: 680,
    toUsers: 620,
    dropOffRate: 8.8,
    color: "#8b5cf6",
    severity: "medium",
  },
  {
    stage: "Treatment Plans → Share",
    fromUsers: 480,
    toUsers: 320,
    dropOffRate: 33.3,
    color: "#f97316",
    severity: "critical",
  },
  {
    stage: "Share → Refer Colleague",
    fromUsers: 320,
    toUsers: 280,
    dropOffRate: 12.5,
    color: "#ef4444",
    severity: "high",
  },
];

const nudgeStrategies: NudgeStrategy[] = [
  {
    trigger: "User completes onboarding but doesn't interact for 24hrs",
    nudgeType: "email",
    timing: "24 hours post-onboarding",
    message: "Try asking: 'What are the latest treatment options for Stage III NSCLC?'",
    expectedLift: 18,
    currentPerformance: 12,
  },
  {
    trigger: "User asks 2+ chat questions but hasn't entered a case",
    nudgeType: "in-app",
    timing: "After 3rd chat interaction",
    message: "Ready to analyze a real case? Try the 'Enter Case' feature →",
    expectedLift: 15,
    currentPerformance: 8,
  },
  {
    trigger: "User manually enters case but doesn't upload files",
    nudgeType: "in-app",
    timing: "Immediately after case entry",
    message: "Upload patient files for more comprehensive analysis (PDF, CCDA, PNG)",
    expectedLift: 22,
    currentPerformance: 14,
  },
  {
    trigger: "User generates treatment plan but doesn't share",
    nudgeType: "in-app",
    timing: "After 1st treatment plan generated",
    message: "Share this plan with your team or download for records",
    expectedLift: 28,
    currentPerformance: 19,
  },
  {
    trigger: "User shares plan but hasn't referred anyone",
    nudgeType: "email",
    timing: "Day 7 after first share",
    message: "Know a colleague who could benefit? Invite them to try OncoBrain Direct",
    expectedLift: 16,
    currentPerformance: 11,
  },
  {
    trigger: "User inactive for 3+ days after any activity",
    nudgeType: "email",
    timing: "Day 3 of inactivity",
    message: "Your patients are waiting. Quick case analysis takes < 5 minutes",
    expectedLift: 12,
    currentPerformance: 7,
  },
];

const nudgeIcons = {
  email: Mail,
  "in-app": Bell,
  sms: MessageCircle,
};

export function DropOffAnalysis() {
  const severityColors = {
    critical: "border-red-500 bg-red-50",
    high: "border-orange-500 bg-orange-50",
    medium: "border-amber-500 bg-amber-50",
  };

  const severityBadges = {
    critical: "bg-red-100 text-red-700 border-red-200",
    high: "bg-orange-100 text-orange-700 border-orange-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
  };

  const totalDropped = dropOffPoints.reduce(
    (sum, point) => sum + (point.fromUsers - point.toUsers),
    0
  );

  return (
    <div className="space-y-4">
      {/* Drop-off Summary */}
      <Card className="p-4 bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-full bg-red-600 flex items-center justify-center shrink-0">
            <TrendingDown className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1">Critical Drop-off Points</h3>
            <div className="text-2xl font-bold text-red-600 mb-1">{totalDropped}</div>
            <p className="text-xs text-red-700 leading-snug">
              Total users lost across all funnel stages
            </p>
          </div>
        </div>
      </Card>

      {/* Drop-off Points */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="size-4 text-orange-600" />
          <h3 className="font-semibold text-sm">Funnel Drop-offs</h3>
          <InfoTooltip content="Shows where users are leaving the funnel. Critical drop-offs (>20%) require immediate attention. Each stage shows the percentage of users who didn't proceed to the next step." />
        </div>
        <div className="space-y-3">
          {dropOffPoints.map((point, idx) => (
            <div
              key={idx}
              className={`border-l-4 rounded-lg p-3 ${severityColors[point.severity]}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1 leading-tight">{point.stage}</div>
                  <Badge className={`text-[10px] ${severityBadges[point.severity]}`}>
                    {point.severity}
                  </Badge>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-bold text-red-600">{point.dropOffRate.toFixed(1)}%</div>
                  <div className="text-[10px] text-muted-foreground">drop-off</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>{point.fromUsers} → {point.toUsers}</span>
                <span className="font-semibold text-red-600">
                  -{point.fromUsers - point.toUsers} users
                </span>
              </div>
              <div className="h-1.5 bg-white/50 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${((point.toUsers / point.fromUsers) * 100)}%`,
                    backgroundColor: point.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Nudge Strategies */}
      <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-start gap-3 mb-3">
          <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <Zap className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <h3 className="font-semibold text-sm mb-1">Automated Nudge Strategies</h3>
              <InfoTooltip content="Triggered messages sent automatically based on user behavior. Email nudges work for re-engagement, in-app nudges catch users in the moment. Expected lift shows projected improvement in conversion rates." />
            </div>
            <p className="text-xs text-blue-700 leading-snug">
              Triggered interventions to reduce drop-offs and increase engagement
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {nudgeStrategies.map((nudge, idx) => {
          const NudgeIcon = nudgeIcons[nudge.nudgeType];
          const potentialLift = nudge.expectedLift - nudge.currentPerformance;

          return (
            <Card key={idx} className="p-3 border-l-4 border-l-purple-500">
              <div className="flex items-start gap-2 mb-2">
                <div className="size-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                  <NudgeIcon className="size-4 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge variant="outline" className="text-[10px]">
                      {nudge.nudgeType}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px]">
                      {nudge.timing}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground leading-snug mb-2">
                    {nudge.trigger}
                  </p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded p-2 mb-3">
                <p className="text-xs leading-snug italic">"{nudge.message}"</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Current Performance</span>
                  <span className="font-bold text-blue-600">{nudge.currentPerformance}%</span>
                </div>
                <Progress value={nudge.currentPerformance} className="h-1.5" />

                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Expected Lift</span>
                  <span className="font-bold text-green-600">+{potentialLift}%</span>
                </div>
                <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-green-400 rounded-full"
                    style={{ width: `${nudge.expectedLift}%` }}
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Impact Summary */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-3 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="text-[10px] text-green-700 mb-1">Potential Recovery</div>
          <div className="text-2xl font-bold text-green-600 mb-0.5">+185</div>
          <p className="text-xs text-green-700 leading-snug">users if all nudges perform</p>
        </Card>

        <Card className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="text-[10px] text-purple-700 mb-1">Avg Lift Expected</div>
          <div className="text-2xl font-bold text-purple-600 mb-0.5">+18%</div>
          <p className="text-xs text-purple-700 leading-snug">across all intervention points</p>
        </Card>
      </div>
    </div>
  );
}