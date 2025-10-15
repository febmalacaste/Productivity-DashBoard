"use client"

import { useState, useEffect } from "react"
import { TaskManager } from "@/components/task-manager"
import { FocusTimer } from "@/components/focus-timer"
import { QuickNotes } from "@/components/quick-notes"
import { ProductivityStats } from "@/components/productivity-stats"
import { DailyGoals } from "@/components/daily-goals"
import { Clock, Target, CheckSquare, TrendingUp } from "lucide-react"

export default function ProductivityDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-balance">Productivity Dashboard</h1>
              <p className="text-muted-foreground mt-1">{formatDate(currentTime)}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-mono font-semibold tabular-nums">{formatTime(currentTime)}</div>
            </div>
          </div>
        </header>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-primary/10 p-2">
                <CheckSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tasks Today</p>
                <p className="text-2xl font-bold">8/12</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-chart-2/10 p-2">
                <Clock className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Focus Time</p>
                <p className="text-2xl font-bold">3.5h</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-chart-3/10 p-2">
                <Target className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Goals</p>
                <p className="text-2xl font-bold">2/3</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-chart-4/10 p-2">
                <TrendingUp className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold">7 days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Tasks and Goals */}
          <div className="space-y-6 lg:col-span-2">
            <TaskManager />
            <DailyGoals />
          </div>

          {/* Right Column - Timer and Notes */}
          <div className="space-y-6">
            <FocusTimer />
            <QuickNotes />
          </div>
        </div>

        {/* Bottom Section - Analytics */}
        <ProductivityStats />
      </div>
    </div>
  )
}
