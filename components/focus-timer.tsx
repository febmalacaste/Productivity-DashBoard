"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw } from "lucide-react"

export function FocusTimer() {
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [mode, setMode] = useState<"focus" | "break">("focus")

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false)
            // Switch modes when timer completes
            if (mode === "focus") {
              setMode("break")
              setMinutes(5)
            } else {
              setMode("focus")
              setMinutes(25)
            }
          } else {
            setMinutes(minutes - 1)
            setSeconds(59)
          }
        } else {
          setSeconds(seconds - 1)
        }
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, minutes, seconds, mode])

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setMinutes(mode === "focus" ? 25 : 5)
    setSeconds(0)
  }

  const switchMode = (newMode: "focus" | "break") => {
    setMode(newMode)
    setIsActive(false)
    setMinutes(newMode === "focus" ? 25 : 5)
    setSeconds(0)
  }

  const progress =
    mode === "focus"
      ? ((25 * 60 - (minutes * 60 + seconds)) / (25 * 60)) * 100
      : ((5 * 60 - (minutes * 60 + seconds)) / (5 * 60)) * 100

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-6 text-2xl font-semibold">Focus Timer</h2>

      <div className="mb-6 flex gap-2">
        <Button
          variant={mode === "focus" ? "default" : "outline"}
          onClick={() => switchMode("focus")}
          className="flex-1"
        >
          Focus
        </Button>
        <Button
          variant={mode === "break" ? "default" : "outline"}
          onClick={() => switchMode("break")}
          className="flex-1"
        >
          Break
        </Button>
      </div>

      <div className="mb-6 text-center">
        <div className="relative mx-auto mb-4 h-48 w-48">
          <svg className="h-full w-full -rotate-90 transform">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
              className="text-primary transition-all duration-1000"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="font-mono text-5xl font-bold tabular-nums">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{mode === "focus" ? "Focus Time" : "Break Time"}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={toggleTimer} className="flex-1" size="lg">
          {isActive ? (
            <>
              <Pause className="mr-2 h-4 w-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Start
            </>
          )}
        </Button>
        <Button onClick={resetTimer} variant="outline" size="lg">
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
