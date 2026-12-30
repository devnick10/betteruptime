"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import type { UptimeData } from "@/components/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"
import { useState } from "react"

export interface UptimeChartProps {
  data: UptimeData[]
}

interface DayData {
  date: string
  uptime: number | null
  shortDay: string
}

const getDateKey = (date: Date) => date.toISOString().slice(0, 10)

export function UptimeChart({ data }: UptimeChartProps) {
  const [range, setRange] = useState<7 | 30>(7)

  const generateChartData = (): DayData[] => {
    const map = new Map<string, number | null>()

    data.forEach((d) => {
      map.set(d.date, d.uptime)
    })

    const result: DayData[] = []

    for (let i = range - 1; i >= 0; i--) {
      const date = new Date()
      date.setUTCDate(date.getUTCDate() - i)

      const key = getDateKey(date)
      const uptime = map.get(key) ?? null

      result.push({
        date: key,
        uptime,
        shortDay: date
          .toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })
          .substring(0, 1),
      })
    }

    return result
  }

  const chartData = generateChartData()

  const valid = chartData.flatMap((d) => (d.uptime === null ? [] : [d.uptime]))
  const avg = valid.length
    ? (valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(2) + "%"
    : "No data"
  const trendValue =
    valid.length >= 2 ? valid[valid.length - 1] - valid[0] : null
  const trend =
    trendValue === null ? "No data" : Math.abs(trendValue).toFixed(2) + "%"

  return (
    <div className="space-y-6">
      <Card className="border-0 bg-linear-to-br from-white to-slate-50 shadow-xl dark:from-slate-900 dark:to-slate-950">
        <CardHeader className="pb-4">
          {/* HEADER */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CardTitle className="text-2xl font-bold">Uptime</CardTitle>

                <div
                  className={`flex items-center gap-1 text-sm font-semibold ${
                    trendValue === null
                      ? "text-muted-foreground"
                      : trendValue >= 0
                        ? "text-emerald-500"
                        : "text-red-500"
                  }`}
                >
                  <TrendingUp className="h-4 w-4" />
                  {trend}
                </div>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Last {range} days • Avg {avg}
              </p>
            </div>

            {/* PREMIUM TOGGLE */}
            <div className="flex rounded-xl bg-slate-200 p-1 dark:bg-slate-800">
              {[7, 30].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r as 7 | 30)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    range === r
                      ? "bg-white text-black shadow dark:bg-slate-700 dark:text-white"
                      : "text-slate-600 hover:opacity-80 dark:text-slate-300"
                  }`}
                >
                  {r}D
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="h-96 w-full">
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
                    if (!active || !payload || !payload.length) return null

                    const d = payload[0].payload

                    return (
                      <div className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white shadow-lg">
                        <p className="opacity-70">{d.date}</p>
                        <p className="font-semibold">
                          {d.uptime === null
                            ? "No data"
                            : d.uptime + "% uptime"}
                        </p>
                      </div>
                    )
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
  )
}
