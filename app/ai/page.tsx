"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Brain,
  Database,
  Activity,
  Cpu,
  TrendingUp,
  RefreshCw,
  CheckCircle2,
  Loader2,
  XCircle,
  Zap,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { aiTrainingLogs, aiDatasets } from "@/lib/products"
import type { AITrainingLog } from "@/lib/products"

// Deterministic accuracy history
const accuracyHistory = Array.from({ length: 30 }, (_, i) => {
  const seed = (i * 16807 + 7) % 2147483647
  const pseudoRandom = (seed - 1) / 2147483646
  return {
    day: `Day ${i + 1}`,
    accuracy: 82 + pseudoRandom * 12 + i * 0.3,
    loss: 0.12 - pseudoRandom * 0.005 * i,
  }
})

const modelPerformance = [
  { model: "PricePredictor", accuracy: 94.2, predictions: 450000 },
  { model: "DealVerdict", accuracy: 91.7, predictions: 320000 },
  { model: "FakeDiscount", accuracy: 88.3, predictions: 180000 },
  { model: "SimilarProducts", accuracy: 86.9, predictions: 210000 },
  { model: "PriceForecast", accuracy: 92.5, predictions: 520000 },
]

export default function AIInsightsPage() {
  const [logs, setLogs] = useState<AITrainingLog[]>(aiTrainingLogs)
  const [isRetraining, setIsRetraining] = useState(false)
  const [liveAccuracy, setLiveAccuracy] = useState(94.2)
  const [liveDataPoints, setLiveDataPoints] = useState(12500000)

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveAccuracy((prev) => {
        const change = (Math.random() - 0.45) * 0.3
        return Math.min(99.9, Math.max(80, prev + change))
      })
      setLiveDataPoints((prev) => prev + Math.floor(Math.random() * 50))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const triggerRetrain = useCallback(() => {
    setIsRetraining(true)
    const newLog: AITrainingLog = {
      id: `t${Date.now()}`,
      timestamp: new Date().toISOString(),
      model: "PricePredictor v3.3",
      accuracy: 0,
      dataPoints: liveDataPoints,
      status: "training",
      improvement: 0,
      epoch: 0,
      loss: 0.1,
    }
    setLogs((prev) => [newLog, ...prev])

    let epoch = 0
    const trainInterval = setInterval(() => {
      epoch += 1
      setLogs((prev) => {
        const updated = [...prev]
        const training = updated.find((l) => l.id === newLog.id)
        if (training) {
          training.epoch = epoch * 15
          training.loss = Math.max(0.02, 0.1 - epoch * 0.008)
          training.accuracy = Math.min(95.5, 80 + epoch * 1.5)
          if (epoch >= 10) {
            training.status = "completed"
            training.improvement = +(Math.random() * 3 + 0.5).toFixed(1)
            setIsRetraining(false)
            clearInterval(trainInterval)
          }
        }
        return updated
      })
    }, 800)
  }, [liveDataPoints])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
              AI <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-muted-foreground">
              Live AI model performance, training logs, and dataset statistics.
            </p>
          </div>
          <Button
            onClick={triggerRetrain}
            disabled={isRetraining}
            className="cta-gradient text-primary-foreground font-semibold gap-2 border-0"
          >
            {isRetraining ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Training...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Retrain All Models
              </>
            )}
          </Button>
        </div>

        {/* Live Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Brain,
              label: "Model Accuracy",
              value: `${liveAccuracy.toFixed(1)}%`,
              sub: "Across all models",
              color: "text-primary",
              pulse: true,
            },
            {
              icon: Database,
              label: "Data Points",
              value: liveDataPoints.toLocaleString(),
              sub: "+24K/hour",
              color: "text-accent",
              pulse: false,
            },
            {
              icon: Cpu,
              label: "Active Models",
              value: "5",
              sub: "3 recently updated",
              color: "text-chart-3",
              pulse: false,
            },
            {
              icon: Activity,
              label: "Predictions Today",
              value: "1.2M",
              sub: "Real-time inference",
              color: "text-[#FACC15]",
              pulse: true,
            },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-5 transition-all hover:border-primary/30 animate-slide-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="mb-3 flex items-center gap-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                {stat.pulse && (
                  <span className="ml-auto flex h-2 w-2">
                    <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Accuracy Chart */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">Model Accuracy Over Time</h2>
                <p className="text-sm text-muted-foreground">30-day rolling accuracy</p>
              </div>
              <Badge className="bg-primary/20 text-primary border-primary/30">Live</Badge>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={accuracyHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={{ stroke: "#334155" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={{ stroke: "#334155" }}
                    tickLine={false}
                    domain={[80, 100]}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#1E293B",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      color: "#F8FAFC",
                      fontSize: "13px",
                    }}
                    formatter={(value: number) => [`${value.toFixed(1)}%`, "Accuracy"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#2563EB"
                    strokeWidth={2}
                    fill="url(#accGrad)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Performance */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.25s" }}>
            <h2 className="mb-4 text-lg font-bold text-foreground">Model Performance</h2>
            <div className="flex flex-col gap-4">
              {modelPerformance.map((model) => (
                <div key={model.model}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{model.model}</span>
                    <span className="text-sm font-bold text-primary">{model.accuracy}%</span>
                  </div>
                  <Progress
                    value={model.accuracy}
                    className="h-2 bg-secondary [&>div]:bg-primary"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {(model.predictions / 1000).toFixed(0)}K predictions
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Datasets */}
        <div className="mt-6 glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Datasets</h2>
              <p className="text-sm text-muted-foreground">Real-time dataset statistics</p>
            </div>
            <Badge className="bg-accent/20 text-accent border-accent/30">Auto-updating</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aiDatasets.map((ds) => (
              <div
                key={ds.name}
                className="rounded-xl bg-secondary/30 p-4 transition-all hover:bg-secondary/50"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Database className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{ds.name}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {ds.records >= 1000000
                    ? `${(ds.records / 1000000).toFixed(1)}M`
                    : `${(ds.records / 1000).toFixed(0)}K`}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{ds.lastUpdated}</span>
                  <span className="text-accent">{ds.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Logs */}
        <div className="mt-6 glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.35s" }}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Training Logs</h2>
              <p className="text-sm text-muted-foreground">Recent AI model training history</p>
            </div>
            <Zap className="h-5 w-5 text-primary" />
          </div>

          <div className="flex flex-col gap-3">
            {logs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className={`flex flex-col gap-2 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between ${
                  log.status === "training"
                    ? "border border-primary/30 bg-primary/5 animate-pulse-glow"
                    : log.status === "failed"
                      ? "border border-destructive/30 bg-destructive/5"
                      : "bg-secondary/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  {log.status === "training" ? (
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin text-primary" />
                  ) : log.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">{log.model}</p>
                    <p className="text-xs text-muted-foreground">
                      Epoch {log.epoch} | Loss: {log.loss.toFixed(3)} |{" "}
                      {log.dataPoints.toLocaleString()} data points
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">
                      {log.accuracy.toFixed(1)}%
                    </p>
                    {log.improvement > 0 && (
                      <p className="flex items-center gap-0.5 text-xs text-accent">
                        <TrendingUp className="h-3 w-3" />+{log.improvement}%
                      </p>
                    )}
                  </div>
                  <Badge
                    className={
                      log.status === "training"
                        ? "bg-primary/20 text-primary border-primary/30"
                        : log.status === "completed"
                          ? "bg-accent/20 text-accent border-accent/30"
                          : "bg-destructive/20 text-destructive border-destructive/30"
                    }
                  >
                    {log.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Predictions Bar Chart */}
        <div className="mt-6 glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <h2 className="mb-4 text-lg font-bold text-foreground">Predictions by Model</h2>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelPerformance} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis
                  dataKey="model"
                  tick={{ fill: "#94A3B8", fontSize: 11 }}
                  axisLine={{ stroke: "#334155" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94A3B8", fontSize: 11 }}
                  axisLine={{ stroke: "#334155" }}
                  tickLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1E293B",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                    fontSize: "13px",
                  }}
                  formatter={(value: number) => [value.toLocaleString(), "Predictions"]}
                />
                <Bar dataKey="predictions" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
