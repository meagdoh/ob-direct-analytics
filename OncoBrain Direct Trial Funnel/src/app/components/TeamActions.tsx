import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  Rocket,
  Target,
  Zap,
  Users,
  Send,
} from "lucide-react";
import { InfoTooltip } from "./InfoTooltip";
import { Progress } from "./ui/progress";
import { useState } from "react";
import { toast } from "sonner";

interface Priority {
  id: string;
  title: string;
  status: "in-progress" | "planned" | "completed";
  owner: string;
  impact: "high" | "medium" | "low";
  dueDate: string;
  progress: number;
  description: string;
  linkedTo: string;
  color: string;
}

const priorities: Priority[] = [
  {
    id: "P-001",
    title: "Add contextual chat prompts after onboarding",
    status: "in-progress",
    owner: "Sarah Chen",
    impact: "high",
    dueDate: "Feb 10, 2026",
    progress: 65,
    description: "Surface suggested questions and use cases immediately after onboarding completion",
    linkedTo: "Drop-off Analysis",
    color: "#10b981",
  },
  {
    id: "P-002",
    title: "Build one-click share functionality for treatment plans",
    status: "in-progress",
    owner: "Marcus Rodriguez",
    impact: "high",
    dueDate: "Feb 8, 2026",
    progress: 40,
    description: "Enable instant sharing with colleagues via link or email from treatment plan view",
    linkedTo: "Drop-off Analysis",
    color: "#f97316",
  },
  {
    id: "P-003",
    title: "Redesign colleague invitation flow with in-app invite",
    status: "planned",
    owner: "Emily Watson",
    impact: "high",
    dueDate: "Feb 15, 2026",
    progress: 15,
    description: "Streamline the referral UX with pre-filled templates and one-tap invites",
    linkedTo: "Virality Metrics",
    color: "#3b82f6",
  },
  {
    id: "P-004",
    title: "Create interactive ROI calculator widget",
    status: "in-progress",
    owner: "David Park",
    impact: "high",
    dueDate: "Feb 12, 2026",
    progress: 80,
    description: "Build calculator showing time savings and diagnostic accuracy improvements",
    linkedTo: "Conversion Barriers",
    color: "#ef4444",
  },
  {
    id: "P-005",
    title: "Implement day-7 case suggestions feature",
    status: "planned",
    owner: "Lisa Thompson",
    impact: "medium",
    dueDate: "Feb 18, 2026",
    progress: 10,
    description: "Auto-suggest additional case types based on user's specialty and usage patterns",
    linkedTo: "Sales Conversion",
    color: "#8b5cf6",
  },
  {
    id: "P-006",
    title: "Ship automated nudge system v1.0",
    status: "completed",
    owner: "Tech Team",
    impact: "high",
    dueDate: "Feb 4, 2026",
    progress: 100,
    description: "Behavioral trigger system for email and in-app notifications now live",
    linkedTo: "Drop-off Nudges",
    color: "#10b981",
  },
];

const statusConfig = {
  "in-progress": {
    label: "In Progress",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Clock,
  },
  planned: {
    label: "Planned",
    color: "bg-amber-100 text-amber-700 border-amber-200",
    icon: AlertCircle,
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-700 border-green-200",
    icon: CheckCircle2,
  },
};

const impactConfig = {
  high: { color: "bg-red-100 text-red-700 border-red-200", label: "High Impact" },
  medium: { color: "bg-orange-100 text-orange-700 border-orange-200", label: "Medium Impact" },
  low: { color: "bg-blue-100 text-blue-700 border-blue-200", label: "Low Impact" },
};

export function TeamActions() {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    setIsSending(true);
    
    // Simulate sending message
    setTimeout(() => {
      toast.success("Message sent to product team!", {
        description: "The team will review your feedback shortly.",
      });
      setMessage("");
      setIsSending(false);
    }, 1000);
  };

  const handleOpenLinear = () => {
    toast.info("Opening Linear workspace...", {
      description: "Redirecting to project board",
    });
    // In real app: window.open('https://linear.app/oncobrain/...', '_blank')
  };

  const inProgressCount = priorities.filter(p => p.status === "in-progress").length;
  const completedCount = priorities.filter(p => p.status === "completed").length;
  const plannedCount = priorities.filter(p => p.status === "planned").length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-full bg-purple-600 flex items-center justify-center shrink-0">
            <Rocket className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center mb-1">
              <h2 className="font-semibold text-sm">Product Team Priorities</h2>
              <InfoTooltip content="What the product team is building right now. All priorities are data-driven from funnel insights and directly impact trial experience and conversion." />
            </div>
            <p className="text-xs text-purple-700 leading-snug mb-2">
              Feature development and UX improvements in active sprint
            </p>
          </div>
        </div>
      </Card>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="p-3 border-l-4 border-l-blue-500">
          <div className="text-[10px] text-muted-foreground mb-0.5">In Progress</div>
          <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
        </Card>
        <Card className="p-3 border-l-4 border-l-amber-500">
          <div className="text-[10px] text-muted-foreground mb-0.5">Planned</div>
          <div className="text-2xl font-bold text-amber-600">{plannedCount}</div>
        </Card>
        <Card className="p-3 border-l-4 border-l-green-500">
          <div className="text-[10px] text-muted-foreground mb-0.5">Done This Week</div>
          <div className="text-2xl font-bold text-green-600">{completedCount}</div>
        </Card>
      </div>

      {/* Priorities List */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="size-4 text-purple-600" />
          <h3 className="font-semibold text-sm">Product Roadmap</h3>
        </div>

        <div className="space-y-3">
          {priorities.map((priority) => {
            const StatusIcon = statusConfig[priority.status].icon;
            
            return (
              <div
                key={priority.id}
                className="border rounded-lg p-3 hover:shadow-md transition-all"
                style={{ borderLeftWidth: "4px", borderLeftColor: priority.color }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className="text-[10px] font-mono text-muted-foreground">{priority.id}</span>
                      <Badge className={`text-[10px] ${statusConfig[priority.status].color}`}>
                        <StatusIcon className="size-2.5 mr-0.5" />
                        {statusConfig[priority.status].label}
                      </Badge>
                      <Badge className={`text-[10px] ${impactConfig[priority.impact].color}`}>
                        {impactConfig[priority.impact].label}
                      </Badge>
                    </div>
                    <h4 className="font-medium text-sm mb-1 leading-tight">{priority.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2 leading-snug">
                      {priority.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Users className="size-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{priority.owner}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{priority.dueDate}</span>
                    </div>
                  </div>

                  {priority.status !== "completed" && (
                    <>
                      <Progress value={priority.progress} className="h-1.5" />
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-bold" style={{ color: priority.color }}>
                          {priority.progress}%
                        </span>
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-1 text-xs">
                    <Zap className="size-3 text-amber-600" />
                    <span className="text-muted-foreground">Linked to:</span>
                    <span className="font-medium text-amber-600">{priority.linkedTo}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-3">
        {/* Linear Integration */}
        <Card className="p-4 bg-gradient-to-br from-gray-50 to-slate-100 border-slate-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded bg-slate-700 flex items-center justify-center shrink-0">
              <ExternalLink className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-0.5">View Full Roadmap</h3>
              <p className="text-xs text-muted-foreground leading-snug">
                See detailed tickets and timelines in Linear
              </p>
            </div>
          </div>
          <Button
            onClick={handleOpenLinear}
            className="w-full bg-slate-700 hover:bg-slate-800 text-white"
            size="sm"
          >
            <ExternalLink className="size-4 mr-2" />
            Open in Linear
          </Button>
        </Card>

        {/* Message Product Team */}
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
              <MessageSquare className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-0.5">Message Product Team</h3>
              <p className="text-xs text-blue-700 leading-snug">
                Share insights or flag urgent issues
              </p>
            </div>
          </div>

          <Textarea
            placeholder="E.g., 'Noticed a spike in drop-offs at step 5. Should we investigate?'"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mb-3 min-h-[80px] text-sm"
          />

          <Button
            onClick={handleSendMessage}
            disabled={isSending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            size="sm"
          >
            {isSending ? (
              <>
                <Clock className="size-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="size-4 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </Card>
      </div>

      {/* Impact Projection */}
      <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-full bg-green-600 flex items-center justify-center shrink-0">
            <Target className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1">Projected Product Impact</h3>
            <p className="text-xs text-green-700 leading-snug mb-3">
              Expected improvements if shipped features perform as designed
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/60 rounded p-2">
                <div className="text-[10px] text-muted-foreground">Funnel Completion</div>
                <div className="text-lg font-bold text-green-600">+12-15%</div>
                <div className="text-[9px] text-green-600">End-to-end lift</div>
              </div>
              <div className="bg-white/60 rounded p-2">
                <div className="text-[10px] text-muted-foreground">Feature Adoption</div>
                <div className="text-lg font-bold text-green-600">+22%</div>
                <div className="text-[9px] text-green-600">Share & referral</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}