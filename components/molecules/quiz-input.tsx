"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"

interface QuizInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder?: string
}

export function QuizInput({ value, onChange, onSubmit, placeholder }: QuizInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && value.trim()) {
      onSubmit()
    }
  }

  return (
    <div className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder || "Digite sua resposta..."}
        className="flex-1 bg-card border-border focus:border-primary focus:ring-primary"
      />
      <Button
        onClick={onSubmit}
        disabled={!value.trim()}
        className="bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Send className="w-4 h-4" />
      </Button>
    </div>
  )
}
