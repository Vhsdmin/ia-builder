"use client"

import { componentLibrary, type ComponentType } from "@/lib/funnel-builder"
import { Card } from "@/components/ui/card"
import {
  LayoutTemplate,
  PlayCircle,
  CheckCircle,
  MessageSquare,
  DollarSign,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  PlusCircle,
  TrendingUp,
  TrendingDown,
  Square,
  Heading,
  Type,
  ImageIcon,
  MoveVertical,
  Minus,
} from "lucide-react"

const iconMap = {
  "layout-template": LayoutTemplate,
  "play-circle": PlayCircle,
  "check-circle": CheckCircle,
  "message-square": MessageSquare,
  "dollar-sign": DollarSign,
  "help-circle": HelpCircle,
  "arrow-right": ArrowRight,
  "shield-check": ShieldCheck,
  "credit-card": CreditCard,
  "plus-circle": PlusCircle,
  "trending-up": TrendingUp,
  "trending-down": TrendingDown,
  square: Square,
  heading: Heading,
  type: Type,
  image: ImageIcon,
  "move-vertical": MoveVertical,
  minus: Minus,
}

interface ComponentPaletteProps {
  currentPageType: "landing" | "checkout" | "upsell" | "downsell"
  onAddComponent: (type: ComponentType) => void
}

export function ComponentPalette({ currentPageType, onAddComponent }: ComponentPaletteProps) {
  const filteredComponents = componentLibrary.filter(
    (comp) => comp.category === "common" || comp.category === "atomic" || comp.category === currentPageType,
  )

  return (
    <div className="p-4 space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-3">Componentes Disponíveis</h3>
        <p className="text-xs text-muted-foreground mb-4">Arraste para adicionar à página</p>
      </div>

      <div className="space-y-2">
        {filteredComponents.map((component) => {
          const Icon = iconMap[component.icon as keyof typeof iconMap]
          return (
            <Card
              key={component.type}
              className="p-3 cursor-move hover:bg-accent transition-colors border-border"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("componentType", component.type)
                e.dataTransfer.effectAllowed = "copy"
              }}
              onClick={() => onAddComponent(component.type)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-primary/10">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{component.label}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
