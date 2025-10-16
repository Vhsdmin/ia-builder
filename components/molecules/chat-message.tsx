"use client"

import { cn } from "@/lib/utils"

interface ChatMessageProps {
  type: "bot" | "user"
  content: string
}

export function ChatMessage({ type, content }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "flex gap-3 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
        type === "user" && "justify-end",
      )}
    >
      {type === "bot" && (
        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
          AI
        </div>
      )}
      <div
        className={cn(
          "rounded-xl px-4 py-3 max-w-[80%]",
          type === "bot" && "bg-card text-card-foreground",
          type === "user" && "bg-primary text-primary-foreground",
        )}
      >
        <p className="text-sm leading-relaxed">{content}</p>
      </div>
    </div>
  )
}
