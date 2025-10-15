"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { StickyNote } from "lucide-react"

export function QuickNotes() {
  const [notes, setNotes] = useState(
    "Meeting notes:\n- Discuss Q1 goals\n- Review team feedback\n- Plan sprint priorities",
  )

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <StickyNote className="h-5 w-5 text-primary" />
        <h2 className="text-2xl font-semibold">Quick Notes</h2>
      </div>
      <Textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Jot down your thoughts..."
        className="min-h-[200px] resize-none bg-secondary border-border font-mono text-sm"
      />
    </div>
  )
}
