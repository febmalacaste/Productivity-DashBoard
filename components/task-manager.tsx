"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Trash2 } from "lucide-react"

interface Task {
  id: string
  title: string
  completed: boolean
}

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Review project proposal", completed: true },
    { id: "2", title: "Update documentation", completed: true },
    { id: "3", title: "Team standup meeting", completed: false },
    { id: "4", title: "Code review for PR #234", completed: false },
    { id: "5", title: "Prepare presentation slides", completed: false },
  ])
  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([
        ...tasks,
        {
          id: Date.now().toString(),
          title: newTask,
          completed: false,
        },
      ])
      setNewTask("")
    }
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Today's Tasks</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {completedCount} of {tasks.length} completed
          </p>
        </div>
        <div className="text-sm font-medium">
          <span className="text-primary">{Math.round((completedCount / tasks.length) * 100)}%</span>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        <Input
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="bg-secondary border-border"
        />
        <Button onClick={addTask} size="icon" className="shrink-0">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 p-3 transition-colors hover:bg-secondary"
          >
            <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(task.id)} />
            <span className={`flex-1 ${task.completed ? "text-muted-foreground line-through" : ""}`}>{task.title}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => deleteTask(task.id)}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
