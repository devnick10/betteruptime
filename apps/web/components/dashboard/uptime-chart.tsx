"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { useState } from "react";

export interface UptimeChartProps {
  data: {
    date: string;
    uptime: number;
  }[];
}

interface DayData {
  date: string;
  uptime: number;
  shortDay: string;
}

const getLocalDateKey = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
    .toISOString()
    .split("T")[0];
};

export function UptimeChart({ data }: UptimeChartProps) {
  const [range, setRange] = useState<7 | 30>(7);

  const generateChartData = (): DayData[] => {
    const today = new Date();
    const map = new Map<string, number>();

    data.forEach((d) => {
      map.set(d.date, d.uptime);
    });

    const result: DayData[] = [];

    for (let i = range - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(today.getDate() - i);

      const key = getLocalDateKey(date);
      const uptime = map.get(key) ?? 0;

      result.push({
        date: key,
        uptime,
        shortDay: date
          .toLocaleDateString("en-US", { weekday: "short" })
          .substring(0, 1),
      });
    }

    return result;
  };

  const chartData = generateChartData();

  const avg =
    chartData.reduce((sum, d) => sum + d.uptime, 0) / chartData.length;

  const trend =
    chartData.length >= 2
      ? chartData[chartData.length - 1].uptime - chartData[0].uptime
      : 0;

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl bg-linear-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
        <CardHeader className="pb-4">

          {/* HEADER */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CardTitle className="text-2xl font-bold">
                  Uptime
                </CardTitle>

                <div
                  className={`flex items-center gap-1 text-sm font-semibold ${
                    trend >= 0 ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  {Math.abs(trend).toFixed(2)}%
                </div>
              </div>

              <p className="text-sm text-muted-foreground mt-1">
                Last {range} days • Avg {avg.toFixed(2)}%
              </p>
            </div>

            {/* PREMIUM TOGGLE */}
            <div className="flex bg-slate-200 dark:bg-slate-800 rounded-xl p-1">
              {[7, 30].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r as 7 | 30)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    range === r
                      ? "bg-white dark:bg-slate-700 shadow text-black dark:text-white"
                      : "text-slate-600 dark:text-slate-300 hover:opacity-80"
                  }`}
                >
                  {r}D
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="w-full h-96">
            <ResponsiveContainer>
              <AreaChart data={chartData}>
                {/* GRADIENT */}
                <defs>
                  <linearGradient id="colorUptime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  opacity={0.2}
                />

                <XAxis
                  dataKey="shortDay"
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                {/* PREMIUM TOOLTIP */}
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || !payload.length) return null;

                    const d = payload[0].payload;

                    return (
                      <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm">
                        <p className="opacity-70">{d.date}</p>
                        <p className="font-semibold">{d.uptime}% uptime</p>
                      </div>
                    );
                  }}
                />

                {/* AREA */}
                <Area
                  type="monotone"
                  dataKey="uptime"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fill="url(#colorUptime)"
                  dot={{ r: 2 }}
                  activeDot={{ r: 5 }}
                  animationDuration={400}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}