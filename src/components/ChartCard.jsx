import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { projectStatusData, productivityData } from "@/data/dashboardData";

/* =========================
   PROJECT STATUS CHART
========================= */

export function ProjectStatusChart() {
  return (
    <Card
      className="
        w-[518px] h-[361px]
        rounded-[10px]
        border-none
        bg-white dark:bg-[#0F172A]
        shadow-[0px_4px_4px_4px_rgba(0,0,0,0.25)]
        [--empty-bar:#E5E7EB] dark:[--empty-bar:#1E293B]
      "
    >
      {/* Title */}
      <CardHeader className="pb-2 pl-[23px] pt-[45px]">
        <CardTitle className="text-[16px] font-semibold text-[#0F172A] dark:text-white">
          Project Status
        </CardTitle>
      </CardHeader>

      {/* Chart */}
      {/* ✅ ONLY CHANGE: pt-4 to push content slightly down */}
      <CardContent className="pt-[5px]">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={projectStatusData}
              margin={{ top: 20, right: 20, left: 20, bottom: 0 }}
              barCategoryGap="40%"
            >
              <XAxis dataKey="name" hide />
              <YAxis hide domain={[0, 100]} />

              <Bar
                dataKey="value"
                barSize={36}
                radius={[6, 6, 0, 0]}
                background={{ fill: "var(--empty-bar)" }}
                isAnimationActive={false}
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Labels */}
        <div className="mt-6 grid grid-cols-4 gap-4">
          {projectStatusData.map((item) => (
            <div key={item.name} className="text-center">
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {item.name}
              </p>
              <p className="text-lg font-semibold text-[#0F172A] dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/* =========================
   TEAM PRODUCTIVITY CHART
========================= */

export function TeamProductivityChart() {
  return (
    <Card
      className="
        w-[517px] h-[361px]
        rounded-[10px]
        border-none
        bg-white dark:bg-[#0F172A]
        shadow-[0px_4px_4px_4px_rgba(0,0,0,0.25)]
      "
    >
      {/* Header */}
      <CardHeader className="pb-2 pl-[23px] pt-[45px]">
        <CardTitle className="text-[16px] font-semibold text-[#0F172A] dark:text-white">
          Team Productivity
        </CardTitle>
      </CardHeader>

      {/* Chart */}
      {/* ✅ SAME vertical alignment fix */}
      <CardContent className="pt-[15px]">
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={productivityData}
              margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="productivityGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 12 }}
              />
              <YAxis hide />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#6366F1"
                strokeWidth={3}
                fill="url(#productivityGradient)"
                dot={{ r: 4, fill: "#6366F1" }}
                activeDot={{ r: 6 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
