"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Target, Plus } from "lucide-react"

interface Goal {
  id: string
  title: string
  completed: boolean
}

export function DailyGoals() {
  const [goals, setGoals] = useState<Goal[]>([
    { id: "1", title: "Complete 3 deep work sessions", completed: true },
    { id: "2", title: "Exercise for 30 minutes", completed: true },
    { id: "3", title: "Read for 20 minutes", completed: false },
  ])
  const [newGoal, setNewGoal] = useState("")

  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([
        ...goals,
        {
          id: Date.now().toString(),
          title: newGoal,
          completed: false,
        },
      ])
      setNewGoal("")
    }
  }

  const toggleGoal = (id: string) => {
    setGoals(goals.map((goal) => (goal.id === id ? { ...goal, completed: !goal.completed } : goal)))
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center gap-2">
        <Target className="h-5 w-5 text-primary" />
        <h2 className="text-2xl font-semibold">Daily Goals</h2>
      </div>

      <div className="mb-4 flex gap-2">
        <Input
          placeholder="Add a daily goal..."
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addGoal()}
          className="bg-secondary border-border"
        />
        <Button onClick={addGoal} size="icon" className="shrink-0">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {goals.map((goal) => (
          <div key={goal.id} className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 p-4">
            <Checkbox checked={goal.completed} onCheckedChange={() => toggleGoal(goal.id)} />
            <span className={`flex-1 ${goal.completed ? "text-muted-foreground line-through" : ""}`}>{goal.title}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
