import { Card } from "./ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { InfoTooltip } from "./InfoTooltip";

const data = [
  { day: 1, activeUsers: 1000, completedPlans: 0, surveys: 0 },
  { day: 3, activeUsers: 920, completedPlans: 450, surveys: 320 },
  { day: 5, activeUsers: 850, completedPlans: 680, surveys: 450 },
  { day: 7, activeUsers: 780, completedPlans: 720, surveys: 520 },
  { day: 10, activeUsers: 710, completedPlans: 650, surveys: 580 },
  { day: 14, activeUsers: 640, completedPlans: 580, surveys: 620 },
  { day: 17, activeUsers: 590, completedPlans: 530, surveys: 590 },
  { day: 21, activeUsers: 550, completedPlans: 490, surveys: 550 },
  { day: 25, activeUsers: 510, completedPlans: 460, surveys: 510 },
  { day: 28, activeUsers: 480, completedPlans: 440, surveys: 480 },
  { day: 30, activeUsers: 450, completedPlans: 420, surveys: 450 },
];

export function DayProgressChart() {
  return (
    <Card className="p-4">
      <div className="flex items-center mb-3">
        <h3 className="font-semibold text-sm">30-Day Trial Progression</h3>
        <InfoTooltip content="Shows user engagement over the trial period. Natural drop-off is expected, but steep declines indicate issues. Survey responses should track with completed plans." />
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPlans" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSurveys" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="day"
            label={{ value: "Day", position: "insideBottom", offset: -5, style: { fontSize: 11 } }}
            stroke="#6b7280"
            tick={{ fontSize: 10 }}
          />
          <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "8px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          <Area
            type="monotone"
            dataKey="activeUsers"
            stroke="#3b82f6"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorUsers)"
            name="Active"
          />
          <Area
            type="monotone"
            dataKey="completedPlans"
            stroke="#10b981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPlans)"
            name="Plans"
          />
          <Area
            type="monotone"
            dataKey="surveys"
            stroke="#f59e0b"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorSurveys)"
            name="Surveys"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}