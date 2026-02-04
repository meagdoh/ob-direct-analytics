import { FunnelStage } from "./components/FunnelStage";
import { SurveyNudge } from "./components/SurveyNudge";
import { MetricCard } from "./components/MetricCard";
import { DayProgressChart } from "./components/DayProgressChart";
import { ViralityMetrics } from "./components/ViralityMetrics";
import { ConversionInsights } from "./components/ConversionInsights";
import { DropOffAnalysis } from "./components/DropOffAnalysis";
import { SalesConversion } from "./components/SalesConversion";
import { TeamActions } from "./components/TeamActions";
import { InfoTooltip } from "./components/InfoTooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Toaster } from "./components/ui/sonner";
import {
  Users,
  TrendingUp,
  Target,
  Clock,
  Brain,
  Zap,
  Filter,
  Download,
  TrendingDown,
  DollarSign,
  Rocket,
} from "lucide-react";

const funnelData = [
  { name: "Created Account (with NPI)", users: 1000, color: "#3b82f6" },
  { name: "Completed Onboarding", users: 880, color: "#a855f7" },
  { name: "Asked General Oncology Chat", users: 750, color: "#10b981" },
  { name: "Manually Entered a Case", users: 680, color: "#f59e0b" },
  { name: "Uploaded Files (PDF/CCDA/PNG)", users: 620, color: "#8b5cf6" },
  { name: "Generated Clinical Gaps", users: 560, color: "#ec4899" },
  { name: "Generated Case Summary", users: 510, color: "#06b6d4" },
  { name: "Generated Treatment Plans", users: 480, color: "#14b8a6" },
  { name: "Shared Treatment Plan", users: 320, color: "#f97316" },
  { name: "Referred a Colleague", users: 280, color: "#ef4444" },
];

const surveys = [
  {
    title: "Value Confirmation",
    question: "Was this useful?",
    trigger: "After first generated treatment plan (with their own data)",
    rationale: "Confirms the core value landed.",
    responseRate: 78,
    avgResponseTime: "< 30s",
    timing: "After first plan",
    topResponses: [
      { text: "Yes, very useful", percentage: 68 },
      { text: "Somewhat useful", percentage: 22 },
      { text: "Not useful", percentage: 10 },
    ],
  },
  {
    title: "Virality Trigger",
    question: "Want to share this with a colleague?",
    trigger: "After generating 2-3 plans",
    rationale: "Tests confidence in output and creates a natural virality moment.",
    responseRate: 64,
    avgResponseTime: "1.2 min",
    timing: "After 2-3 plans",
    topResponses: [
      { text: "Yes, send invitation", percentage: 42 },
      { text: "Maybe later", percentage: 38 },
      { text: "No thanks", percentage: 20 },
    ],
  },
  {
    title: "Workflow Integration",
    question: "Is this becoming part of your workflow?",
    trigger: "Around day 10-14 from first login + at least 5 completed plans",
    rationale: "Distinguishes casual use from early adoption.",
    responseRate: 72,
    avgResponseTime: "45s",
    timing: "Day 10-14",
    topResponses: [
      { text: "Yes, using regularly", percentage: 54 },
      { text: "Still evaluating", percentage: 32 },
      { text: "Not yet integrated", percentage: 14 },
    ],
  },
  {
    title: "Conversion Intent",
    question: "What would make this a must-have?",
    trigger: "Before day 30 from first login",
    rationale: "Identifies conversion blockers and inform next steps.",
    responseRate: 68,
    avgResponseTime: "2.5 min",
    timing: "Before day 30",
  },
];

export default function App() {
  const totalSignups = 1000;
  const finalConversions = 280;
  const overallConversion = ((finalConversions / totalSignups) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 pb-6">
      <Toaster position="top-center" />
      {/* Header */}
      <div className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="size-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <Brain className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold leading-tight">OncoBrain Direct</h1>
              <p className="text-xs text-muted-foreground">30-Day Trial Funnel</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs px-2 py-0.5">
              <Zap className="size-3 mr-1" />
              Live
            </Badge>
            <Badge className="text-xs px-2 py-0.5 bg-blue-600">Feb 2026</Badge>
            <Badge variant="secondary" className="text-xs px-2 py-0.5 ml-auto">
              {overallConversion}% conversion
            </Badge>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <MetricCard
            title="Trial Signups"
            value={totalSignups.toLocaleString()}
            change="+12%"
            changeType="positive"
            icon={Users}
            iconColor="#3b82f6"
          />
          <MetricCard
            title="Conversion"
            value={`${overallConversion}%`}
            change="+3.2%"
            changeType="positive"
            icon={Target}
            iconColor="#10b981"
          />
          <MetricCard
            title="Time to Plan"
            value="2.4 days"
            change="-0.6d"
            changeType="positive"
            icon={Clock}
            iconColor="#f59e0b"
          />
          <MetricCard
            title="Plan Rate"
            value="48%"
            change="-4.8%"
            changeType="negative"
            icon={TrendingUp}
            iconColor="#8b5cf6"
          />
        </div>

        <Tabs defaultValue="funnel" className="space-y-4">
          <div className="space-y-2">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="funnel" className="text-xs px-2">
                <Filter className="size-3 mr-1" />
                Funnel
              </TabsTrigger>
              <TabsTrigger value="dropoff" className="text-xs px-2">
                <TrendingDown className="size-3 mr-1" />
                Drop-off
              </TabsTrigger>
              <TabsTrigger value="surveys" className="text-xs px-2">
                <Zap className="size-3 mr-1" />
                Surveys
              </TabsTrigger>
            </TabsList>
            
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="virality" className="text-xs px-2">
                <Users className="size-3 mr-1" />
                Viral
              </TabsTrigger>
              <TabsTrigger value="conversion" className="text-xs px-2">
                <Target className="size-3 mr-1" />
                Convert
              </TabsTrigger>
              <TabsTrigger value="sales" className="text-xs px-2">
                <DollarSign className="size-3 mr-1" />
                Sales
              </TabsTrigger>
            </TabsList>

            <TabsList className="grid w-full grid-cols-1">
              <TabsTrigger value="product" className="text-xs px-2">
                <Rocket className="size-3 mr-1" />
                Product Priorities
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="funnel" className="space-y-4 mt-4">
            <Card className="p-4">
              <div className="flex items-center mb-2">
                <h2 className="font-semibold text-sm">User Journey</h2>
                <InfoTooltip content="The complete path users take from signup to referral. Each stage shows total users, conversion rate from signup, and drop-off from previous stage. Lower drop-offs indicate better product-market fit." />
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Track progression through trial milestones
              </p>

              <div className="space-y-2">
                {funnelData.map((stage, index) => (
                  <FunnelStage
                    key={index}
                    name={stage.name}
                    users={stage.users}
                    totalUsers={totalSignups}
                    previousUsers={index > 0 ? funnelData[index - 1].users : undefined}
                    color={stage.color}
                    index={index + 1}
                  />
                ))}
              </div>
            </Card>

            <DayProgressChart />
          </TabsContent>

          <TabsContent value="dropoff" className="space-y-4 mt-4">
            <DropOffAnalysis />
          </TabsContent>

          <TabsContent value="surveys" className="space-y-4 mt-4">
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <div className="flex items-start gap-3">
                <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Zap className="size-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center mb-1">
                    <h2 className="font-semibold text-sm">Strategic Surveys</h2>
                    <InfoTooltip content="Micro-surveys triggered at key moments in the user journey. Short, contextual questions maximize response rates. Each survey serves a dual purpose: gather insights and nudge behavior." />
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 leading-snug">
                    Timed to validate value, encourage sharing, and identify barriers
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge className="bg-blue-600 text-xs">Viral Growth</Badge>
                    <Badge className="bg-green-600 text-xs">Conversion</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              {surveys.map((survey, index) => (
                <SurveyNudge key={index} {...survey} />
              ))}
            </div>

            <Card className="p-4 bg-amber-50 border-amber-200">
              <div className="flex items-start gap-2">
                <Download className="size-4 text-amber-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-2">Implementation Notes</h3>
                  <ul className="text-xs text-muted-foreground space-y-1 leading-snug">
                    <li>• 1-click responses reduce friction</li>
                    <li>• Timed with success moments</li>
                    <li>• Progressive engagement over time</li>
                    <li>• Each survey drives clear action</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="virality" className="mt-4">
            <ViralityMetrics />
          </TabsContent>

          <TabsContent value="conversion" className="mt-4">
            <ConversionInsights />
          </TabsContent>

          <TabsContent value="sales" className="mt-4">
            <SalesConversion />
          </TabsContent>

          <TabsContent value="product" className="mt-4">
            <TeamActions />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}