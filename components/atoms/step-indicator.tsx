"use client"

import { cn } from "@/lib/utils"

interface StepIndicatorProps {
  stepNumber: number
  label: string
  status: "completed" | "active" | "pending"
}

export function StepIndicator({ stepNumber, label, status }: StepIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-2 relative z-10">
      <div
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300",
          "border-2",
          status === "active" &&
            "bg-primary text-primary-foreground border-primary scale-110 shadow-lg shadow-primary/50",
          status === "completed" && "bg-primary/80 text-primary-foreground border-primary/80",
          status === "pending" && "bg-card text-muted-foreground border-border",
        )}
      >
        {status === "completed" ? "✓" : stepNumber}
      </div>
      <span
        className={cn(
          "text-xs text-center max-w-[80px] leading-tight",
          status === "active" && "text-primary font-semibold",
          status === "completed" && "text-foreground",
          status === "pending" && "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </div>
  )
}
