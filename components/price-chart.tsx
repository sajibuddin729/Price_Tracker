"use client"

import { useMemo } from "react"
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import type { PricePoint } from "@/lib/products"

interface PriceChartProps {
  data: PricePoint[]
  currentPrice: number
  range: string
}

export function PriceChart({ data, currentPrice, range }: PriceChartProps) {
  const filteredData = useMemo(() => {
    const now = new Date("2026-03-03T12:00:00Z")
    const days =
      range === "7d" ? 7 : range === "30d" ? 30 : range === "90d" ? 90 : 365
    const cutoff = new Date(now)
    cutoff.setDate(cutoff.getDate() - days)
    return data.filter((p) => new Date(p.date) >= cutoff)
  }, [data, range])

  const lowest = useMemo(() => Math.min(...filteredData.map((p) => p.price)), [filteredData])
  const highest = useMemo(() => Math.max(...filteredData.map((p) => p.price)), [filteredData])

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            axisLine={{ stroke: "#334155" }}
            tickLine={false}
            tickFormatter={(val) => {
              const d = new Date(val)
              return `${d.getMonth() + 1}/${d.getDate()}`
            }}
          />
          <YAxis
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            axisLine={{ stroke: "#334155" }}
            tickLine={false}
            domain={[lowest * 0.95, highest * 1.05]}
            tickFormatter={(val) => `$${val}`}
          />
          <Tooltip
            contentStyle={{
              background: "#1E293B",
              border: "1px solid #334155",
              borderRadius: "8px",
              color: "#F8FAFC",
              fontSize: "13px",
            }}
            labelFormatter={(label) => new Date(label).toLocaleDateString()}
            formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#2563EB"
            strokeWidth={2}
            fill="url(#priceGradient)"
            dot={false}
            activeDot={{
              r: 5,
              fill: "#2563EB",
              stroke: "#0B1120",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Lowest: <strong className="text-accent">${lowest.toFixed(2)}</strong>
        </span>
        <span>
          Current: <strong className="text-foreground">${currentPrice}</strong>
        </span>
        <span>
          Highest: <strong className="text-destructive">${highest.toFixed(2)}</strong>
        </span>
      </div>
    </div>
  )
}
