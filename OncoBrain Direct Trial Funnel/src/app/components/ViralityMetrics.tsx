import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Users, Share2, TrendingUp, UserPlus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { InfoTooltip } from "./InfoTooltip";

const referralData = [
  { source: "Colleague Share", referrals: 142, color: "#3b82f6" },
  { source: "Treatment Plan Download", referrals: 98, color: "#10b981" },
  { source: "In-App Referral", referrals: 76, color: "#f59e0b" },
  { source: "Email Forward", referrals: 54, color: "#8b5cf6" },
  { source: "Other", referrals: 30, color: "#6b7280" },
];

export function ViralityMetrics() {
  const totalReferrals = referralData.reduce((sum, item) => sum + item.referrals, 0);
  const viralCoefficient = 0.42; // K-factor
  const avgReferralsPerUser = 1.3;

  return (
    <div className="space-y-4">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-3">
        <Card className="p-3 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-full bg-blue-100 flex items-center justify-center">
                <Share2 className="size-4 text-blue-600" />
              </div>
              <div className="flex items-center">
                <div>
                  <div className="text-[10px] text-muted-foreground">Viral Coefficient</div>
                  <div className="text-xl font-bold text-blue-600">{viralCoefficient}</div>
                </div>
                <InfoTooltip content="K-factor measuring viral growth. Above 1.0 means exponential growth. Calculated as: (invites sent per user) × (conversion rate of invites). Target: >1.0 for true virality." />
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">
              {viralCoefficient < 1 ? "Sub-viral" : "Viral"}
            </Badge>
          </div>
        </Card>

        <Card className="p-3 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-full bg-green-100 flex items-center justify-center">
                <UserPlus className="size-4 text-green-600" />
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Avg Referrals/User</div>
                <div className="text-xl font-bold text-green-600">{avgReferralsPerUser}</div>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">Target: 2.0+</Badge>
          </div>
        </Card>

        <Card className="p-3 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-full bg-amber-100 flex items-center justify-center">
                <TrendingUp className="size-4 text-amber-600" />
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Total Referrals</div>
                <div className="text-xl font-bold text-amber-600">{totalReferrals}</div>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">30 days</Badge>
          </div>
        </Card>
      </div>

      {/* Referral Sources */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <h3 className="font-semibold text-sm">Referral Sources</h3>
            <InfoTooltip content="Tracks where new trial signups come from. Colleague shares and treatment plan downloads indicate high confidence in the product. Focus on amplifying top-performing channels." />
          </div>
          <Badge variant="outline" className="text-xs">
            <Users className="size-3 mr-1" />
            Virality
          </Badge>
        </div>
        <div className="space-y-3">
          {referralData.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">{item.source}</span>
                <span className="font-bold" style={{ color: item.color }}>
                  {item.referrals}
                </span>
              </div>
              <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(item.referrals / totalReferrals) * 100}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}