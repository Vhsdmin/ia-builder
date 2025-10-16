"use client"

import type React from "react"

import type { BuilderComponent } from "@/lib/funnel-builder"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GripVertical, Trash2, Settings } from "lucide-react"

interface CanvasAreaProps {
  components: BuilderComponent[]
  selectedComponentId: string | null
  onSelectComponent: (id: string) => void
  onDeleteComponent: (id: string) => void
  onReorderComponents: (components: BuilderComponent[]) => void
  onDropComponent: (componentType: string) => void
}

export function CanvasArea({
  components,
  selectedComponentId,
  onSelectComponent,
  onDeleteComponent,
  onReorderComponents,
  onDropComponent,
}: CanvasAreaProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "copy"
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const componentType = e.dataTransfer.getData("componentType")
    if (componentType) {
      onDropComponent(componentType)
    }
  }

  const handleComponentDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData("componentIndex", index.toString())
    e.dataTransfer.effectAllowed = "move"
  }

  const handleComponentDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault()
    e.stopPropagation()

    const sourceIndex = Number.parseInt(e.dataTransfer.getData("componentIndex"))
    if (isNaN(sourceIndex) || sourceIndex === targetIndex) return

    const newComponents = [...components]
    const [movedComponent] = newComponents.splice(sourceIndex, 1)
    newComponents.splice(targetIndex, 0, movedComponent)

    // Update order
    const reorderedComponents = newComponents.map((comp, idx) => ({
      ...comp,
      order: idx,
    }))

    onReorderComponents(reorderedComponents)
  }

  if (components.length === 0) {
    return (
      <div
        className="flex-1 flex items-center justify-center border-2 border-dashed border-border rounded-lg m-4"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="text-center p-8">
          <p className="text-muted-foreground mb-2">Arraste componentes aqui para começar</p>
          <p className="text-sm text-muted-foreground">ou clique nos componentes da barra lateral</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col" onDragOver={handleDragOver} onDrop={handleDrop}>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-3">
          {components
            .sort((a, b) => a.order - b.order)
            .map((component, index) => (
              <Card
                key={component.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedComponentId === component.id ? "ring-2 ring-primary" : "hover:border-primary/50"
                }`}
                draggable
                onDragStart={(e) => handleComponentDragStart(e, index)}
                onDragOver={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                }}
                onDrop={(e) => handleComponentDrop(e, index)}
                onClick={() => onSelectComponent(component.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="cursor-move">
                    <GripVertical className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{component.label}</p>
                    <p className="text-xs text-muted-foreground">{component.type}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectComponent(component.id)
                      }}
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteComponent(component.id)
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                {/* Component Preview */}
                <div className="mt-3 p-3 bg-muted/50 rounded-md text-sm">
                  <pre className="text-xs overflow-x-auto">{JSON.stringify(component.props, null, 2)}</pre>
                </div>
              </Card>
            ))}
        </div>
      </div>
    </div>
  )
}
