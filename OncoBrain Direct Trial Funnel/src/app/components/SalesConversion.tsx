import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { DollarSign, TrendingUp, Award, Users, Target, Zap } from "lucide-react";
import { Progress } from "./ui/progress";
import { InfoTooltip } from "./InfoTooltip";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";

interface ContractTier {
  name: string;
  monthlyPrice: number;
  convertedUsers: number;
  conversionRate: number;
  color: string;
  features: string;
}

interface UserSegment {
  segment: string;
  trialUsers: number;
  converted: number;
  conversionRate: number;
  avgContractValue: number;
  totalRevenue: number;
  color: string;
}

const contractTiers: ContractTier[] = [
  {
    name: "Starter",
    monthlyPrice: 299,
    convertedUsers: 85,
    conversionRate: 30.4,
    color: "#3b82f6",
    features: "1-3 users, basic features",
  },
  {
    name: "Professional",
    monthlyPrice: 599,
    convertedUsers: 142,
    conversionRate: 50.7,
    color: "#10b981",
    features: "4-10 users, advanced analytics",
  },
  {
    name: "Enterprise",
    monthlyPrice: 1299,
    convertedUsers: 53,
    conversionRate: 18.9,
    color: "#8b5cf6",
    features: "Unlimited users, white-glove",
  },
];

const userSegments: UserSegment[] = [
  {
    segment: "Power Users (5+ plans)",
    trialUsers: 340,
    converted: 194,
    conversionRate: 57.1,
    avgContractValue: 799,
    totalRevenue: 155006,
    color: "#10b981",
  },
  {
    segment: "Engaged (2-4 plans)",
    trialUsers: 420,
    converted: 72,
    conversionRate: 17.1,
    avgContractValue: 499,
    totalRevenue: 35928,
    color: "#3b82f6",
  },
  {
    segment: "Explorers (1 plan)",
    trialUsers: 160,
    converted: 14,
    conversionRate: 8.8,
    avgContractValue: 299,
    totalRevenue: 4186,
    color: "#f59e0b",
  },
  {
    segment: "Inactive (0 plans)",
    trialUsers: 80,
    converted: 0,
    conversionRate: 0,
    avgContractValue: 0,
    totalRevenue: 0,
    color: "#ef4444",
  },
];

const revenueByFeatureUsage = [
  { feature: "Shared Plans", revenue: 89400, users: 142, color: "#10b981" },
  { feature: "Referred Colleague", revenue: 76200, users: 98, color: "#3b82f6" },
  { feature: "Uploaded Files", revenue: 45800, users: 87, color: "#8b5cf6" },
  { feature: "Clinical Gaps", revenue: 38720, users: 76, color: "#f59e0b" },
];

export function SalesConversion() {
  const totalConverted = contractTiers.reduce((sum, tier) => sum + tier.convertedUsers, 0);
  const totalTrialUsers = 1000;
  const overallConversionRate = ((totalConverted / totalTrialUsers) * 100).toFixed(1);
  
  const totalMRR = contractTiers.reduce(
    (sum, tier) => sum + tier.monthlyPrice * tier.convertedUsers,
    0
  );
  const totalARR = totalMRR * 12;
  const avgContractValue = Math.round(totalMRR / totalConverted);

  const pieData = contractTiers.map(tier => ({
    name: tier.name,
    value: tier.convertedUsers,
    color: tier.color,
  }));

  return (
    <div className="space-y-4">
      {/* Product Header */}
      <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-blue-600 text-xs">OncoBrain Direct</Badge>
          <Badge variant="outline" className="text-xs">30-Day Trial → Paid</Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-snug">
          Direct-to-consumer product performance and revenue metrics from trial conversions
        </p>
      </Card>

      {/* Hero Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-full bg-green-600 flex items-center justify-center shrink-0">
              <DollarSign className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-green-700 mb-0.5">Total ARR</div>
              <div className="text-2xl font-bold text-green-600 mb-0.5">
                ${(totalARR / 1000).toFixed(0)}K
              </div>
              <p className="text-xs text-green-700 leading-snug">from {totalConverted} customers</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
              <Target className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-blue-700 mb-0.5">Trial → Paid</div>
              <div className="text-2xl font-bold text-blue-600 mb-0.5">{overallConversionRate}%</div>
              <p className="text-xs text-blue-700 leading-snug">{totalConverted} of {totalTrialUsers} converted</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-full bg-purple-600 flex items-center justify-center shrink-0">
              <Award className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-purple-700 mb-0.5">Avg Contract</div>
              <div className="text-2xl font-bold text-purple-600 mb-0.5">${avgContractValue}</div>
              <p className="text-xs text-purple-700 leading-snug">monthly per customer</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-full bg-amber-600 flex items-center justify-center shrink-0">
              <TrendingUp className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-amber-700 mb-0.5">Monthly MRR</div>
              <div className="text-2xl font-bold text-amber-600 mb-0.5">
                ${(totalMRR / 1000).toFixed(0)}K
              </div>
              <p className="text-xs text-amber-700 leading-snug">recurring revenue</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Contract Tiers */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="size-4 text-green-600" />
          <h3 className="font-semibold text-sm">Contract Tiers</h3>
          <InfoTooltip content="Shows which pricing plans users convert to. Professional tier has highest conversion rate, balancing features and price. Track which trial behaviors predict higher-tier conversions." />
        </div>

        <div className="space-y-3 mb-4">
          {contractTiers.map((tier, idx) => {
            const tierRevenue = tier.monthlyPrice * tier.convertedUsers * 12;
            return (
              <div key={idx} className="border rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{tier.name}</span>
                      <Badge style={{ backgroundColor: `${tier.color}20`, color: tier.color }} className="text-[10px]">
                        ${tier.monthlyPrice}/mo
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{tier.features}</p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <div className="text-xl font-bold" style={{ color: tier.color }}>
                      {tier.convertedUsers}
                    </div>
                    <div className="text-[10px] text-muted-foreground">users</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div className="bg-muted/30 rounded p-2">
                    <div className="text-[10px] text-muted-foreground">Conversion</div>
                    <div className="text-sm font-bold" style={{ color: tier.color }}>
                      {tier.conversionRate}%
                    </div>
                  </div>
                  <div className="bg-muted/30 rounded p-2">
                    <div className="text-[10px] text-muted-foreground">ARR from tier</div>
                    <div className="text-sm font-bold text-green-600">
                      ${(tierRevenue / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>

                <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${tier.conversionRate}%`, backgroundColor: tier.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie Chart */}
        <div className="bg-muted/20 rounded-lg p-3">
          <div className="text-xs font-medium text-muted-foreground mb-2">CONVERSION SPLIT</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "8px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-3 mt-2">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <div className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* User Segments */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="size-4 text-blue-600" />
          <h3 className="font-semibold text-sm">Conversion by User Segment</h3>
          <InfoTooltip content="User behavior during trial predicts conversion. Power Users (5+ plans) convert at 57% and have 2.7x higher contract values. Focus on moving users to power user status." />
        </div>

        <div className="space-y-3">
          {userSegments.map((segment, idx) => (
            <div key={idx} className="border rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1">{segment.segment}</div>
                  <div className="text-xs text-muted-foreground">
                    {segment.trialUsers} trial users → {segment.converted} converted
                  </div>
                </div>
                <div
                  className="size-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${segment.color}20` }}
                >
                  <div className="text-center">
                    <div className="text-xs font-bold leading-none" style={{ color: segment.color }}>
                      {segment.conversionRate}%
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-2">
                <div className="bg-muted/30 rounded p-1.5">
                  <div className="text-[9px] text-muted-foreground mb-0.5">Avg Contract</div>
                  <div className="text-xs font-bold text-purple-600">
                    ${segment.avgContractValue}
                  </div>
                </div>
                <div className="bg-muted/30 rounded p-1.5">
                  <div className="text-[9px] text-muted-foreground mb-0.5">Total Revenue</div>
                  <div className="text-xs font-bold text-green-600">
                    ${(segment.totalRevenue / 1000).toFixed(0)}K
                  </div>
                </div>
                <div className="bg-muted/30 rounded p-1.5">
                  <div className="text-[9px] text-muted-foreground mb-0.5">Customers</div>
                  <div className="text-xs font-bold" style={{ color: segment.color }}>
                    {segment.converted}
                  </div>
                </div>
              </div>

              <Progress value={segment.conversionRate} className="h-1.5" />
            </div>
          ))}
        </div>
      </Card>

      {/* Revenue by Feature Usage */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="size-4 text-amber-600" />
          <h3 className="font-semibold text-sm">Revenue Impact by Feature</h3>
          <InfoTooltip content="Trial features that drive the highest revenue conversions. Users who share treatment plans generate 2.3x more revenue than those who don't. Prioritize nudges toward these high-value behaviors." />
        </div>

        <div className="space-y-3">
          {revenueByFeatureUsage.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{item.feature}</span>
                  <div className="text-right">
                    <span className="text-sm font-bold text-green-600">
                      ${(item.revenue / 1000).toFixed(0)}K
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">ARR</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>{item.users} converted users</span>
                  <span>${Math.round(item.revenue / item.users)}/user</span>
                </div>
                <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.revenue / 89400) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Projections */}
      <Card className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
              <TrendingUp className="size-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-1">12-Month Projection</h3>
              <p className="text-xs text-indigo-700 leading-snug mb-3">
                Based on current conversion rates and growth trajectory
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/60 rounded-lg p-3">
              <div className="text-xs text-muted-foreground mb-1">Projected ARR</div>
              <div className="text-2xl font-bold text-indigo-600">$4.2M</div>
              <div className="text-[10px] text-green-600 font-medium mt-1">+285% growth</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3">
              <div className="text-xs text-muted-foreground mb-1">Total Customers</div>
              <div className="text-2xl font-bold text-indigo-600">1,240</div>
              <div className="text-[10px] text-green-600 font-medium mt-1">+343% growth</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}