"use client"

import type { BuilderComponent } from "@/lib/funnel-builder"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PropertiesPanelProps {
  component: BuilderComponent | null
  onUpdateComponent: (id: string, props: Record<string, any>, colors?: Partial<BuilderComponent>) => void
}

export function PropertiesPanel({ component, onUpdateComponent }: PropertiesPanelProps) {
  if (!component) {
    return (
      <div className="p-4 h-full flex items-center justify-center">
        <p className="text-muted-foreground text-sm text-center">
          Selecione um componente para editar suas propriedades
        </p>
      </div>
    )
  }

  const handlePropChange = (key: string, value: any) => {
    onUpdateComponent(component.id, {
      ...component.props,
      [key]: value,
    })
  }

  const handleColorChange = (colorKey: keyof BuilderComponent, value: string) => {
    onUpdateComponent(component.id, component.props, {
      [colorKey]: value,
    })
  }

  const handleGradientToggle = (enabled: boolean) => {
    onUpdateComponent(component.id, component.props, {
      useGradient: enabled,
      gradientType: enabled ? component.gradientType || "linear" : undefined,
      gradientDirection: enabled ? component.gradientDirection || "to-br" : undefined,
      gradientFrom: enabled ? component.gradientFrom || component.backgroundColor || "#10b981" : undefined,
      gradientVia: enabled ? component.gradientVia || "#000000" : undefined,
      gradientTo: enabled ? component.gradientTo || component.backgroundColor || "#10b981" : undefined,
    })
  }

  const renderPropInput = (key: string, value: any) => {
    if (typeof value === "boolean") {
      return (
        <div className="flex items-center justify-between">
          <Label htmlFor={key} className="text-sm">
            {key}
          </Label>
          <Switch id={key} checked={value} onCheckedChange={(checked) => handlePropChange(key, checked)} />
        </div>
      )
    }

    if (typeof value === "number") {
      return (
        <div className="space-y-2">
          <Label htmlFor={key} className="text-sm">
            {key}
          </Label>
          <Input
            id={key}
            type="number"
            value={value}
            onChange={(e) => handlePropChange(key, Number.parseInt(e.target.value) || 0)}
          />
        </div>
      )
    }

    if (Array.isArray(value)) {
      return (
        <div className="space-y-2">
          <Label htmlFor={key} className="text-sm">
            {key}
          </Label>
          <Textarea
            id={key}
            value={value.join("\n")}
            onChange={(e) =>
              handlePropChange(
                key,
                e.target.value.split("\n").filter((v) => v.trim()),
              )
            }
            rows={4}
          />
          <p className="text-xs text-muted-foreground">Um item por linha</p>
        </div>
      )
    }

    if (typeof value === "string" && value.length > 50) {
      return (
        <div className="space-y-2">
          <Label htmlFor={key} className="text-sm">
            {key}
          </Label>
          <Textarea id={key} value={value} onChange={(e) => handlePropChange(key, e.target.value)} rows={3} />
        </div>
      )
    }

    return (
      <div className="space-y-2">
        <Label htmlFor={key} className="text-sm">
          {key}
        </Label>
        <Input id={key} value={value} onChange={(e) => handlePropChange(key, e.target.value)} />
      </div>
    )
  }

  const supportsColorCustomization = component.type !== "checkout-form" && component.type !== "order-bump"

  return (
    <div className="p-4 space-y-6 overflow-y-auto h-full">
      <div>
        <h3 className="text-sm font-semibold mb-1">{component.label}</h3>
        <p className="text-xs text-muted-foreground">{component.type}</p>
      </div>

      {supportsColorCustomization && (
        <>
          <Separator />
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Cores</h4>

            <div className="flex items-center justify-between">
              <Label htmlFor="useGradient" className="text-sm">
                Usar Gradiente
              </Label>
              <Switch
                id="useGradient"
                checked={component.useGradient || false}
                onCheckedChange={handleGradientToggle}
              />
            </div>

            {component.useGradient ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="gradientType" className="text-sm">
                    Tipo de Gradiente
                  </Label>
                  <Select
                    value={component.gradientType || "linear"}
                    onValueChange={(value) => handleColorChange("gradientType", value as "linear" | "radial")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="linear">Linear</SelectItem>
                      <SelectItem value="radial">Radial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {component.gradientType === "linear" && (
                  <div className="space-y-2">
                    <Label htmlFor="gradientDirection" className="text-sm">
                      Direção
                    </Label>
                    <Select
                      value={component.gradientDirection || "to-br"}
                      onValueChange={(value) => handleColorChange("gradientDirection", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="to-r">Para Direita</SelectItem>
                        <SelectItem value="to-l">Para Esquerda</SelectItem>
                        <SelectItem value="to-t">Para Cima</SelectItem>
                        <SelectItem value="to-b">Para Baixo</SelectItem>
                        <SelectItem value="to-br">Diagonal Baixo-Direita</SelectItem>
                        <SelectItem value="to-bl">Diagonal Baixo-Esquerda</SelectItem>
                        <SelectItem value="to-tr">Diagonal Cima-Direita</SelectItem>
                        <SelectItem value="to-tl">Diagonal Cima-Esquerda</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="gradientFrom" className="text-sm">
                    Cor Inicial
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="gradientFrom"
                      type="color"
                      value={component.gradientFrom || "#10b981"}
                      onChange={(e) => handleColorChange("gradientFrom", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.gradientFrom || "#10b981"}
                      onChange={(e) => handleColorChange("gradientFrom", e.target.value)}
                      placeholder="#10b981"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gradientVia" className="text-sm">
                    Cor Intermediária (opcional)
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="gradientVia"
                      type="color"
                      value={component.gradientVia || "#000000"}
                      onChange={(e) => handleColorChange("gradientVia", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.gradientVia || "#000000"}
                      onChange={(e) => handleColorChange("gradientVia", e.target.value)}
                      placeholder="#000000"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gradientTo" className="text-sm">
                    Cor Final
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="gradientTo"
                      type="color"
                      value={component.gradientTo || "#10b981"}
                      onChange={(e) => handleColorChange("gradientTo", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.gradientTo || "#10b981"}
                      onChange={(e) => handleColorChange("gradientTo", e.target.value)}
                      placeholder="#10b981"
                      className="flex-1"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="backgroundColor" className="text-sm">
                    Cor de Fundo
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="backgroundColor"
                      type="color"
                      value={component.backgroundColor || "#ffffff"}
                      onChange={(e) => handleColorChange("backgroundColor", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.backgroundColor || "#ffffff"}
                      onChange={(e) => handleColorChange("backgroundColor", e.target.value)}
                      placeholder="#ffffff"
                      className="flex-1"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="textColor" className="text-sm">
                Cor do Texto
              </Label>
              <div className="flex gap-2">
                <Input
                  id="textColor"
                  type="color"
                  value={component.textColor || "#000000"}
                  onChange={(e) => handleColorChange("textColor", e.target.value)}
                  className="w-16 h-10 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={component.textColor || "#000000"}
                  onChange={(e) => handleColorChange("textColor", e.target.value)}
                  placeholder="#000000"
                  className="flex-1"
                />
              </div>
            </div>

            {(component.type === "button" ||
              component.type === "hero" ||
              component.type === "cta" ||
              component.type === "upsell-offer" ||
              component.type === "downsell-offer") && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="buttonColor" className="text-sm">
                    Cor do Botão
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="buttonColor"
                      type="color"
                      value={component.buttonColor || "#10b981"}
                      onChange={(e) => handleColorChange("buttonColor", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.buttonColor || "#10b981"}
                      onChange={(e) => handleColorChange("buttonColor", e.target.value)}
                      placeholder="#10b981"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="buttonTextColor" className="text-sm">
                    Cor do Texto do Botão
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="buttonTextColor"
                      type="color"
                      value={component.buttonTextColor || "#ffffff"}
                      onChange={(e) => handleColorChange("buttonTextColor", e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={component.buttonTextColor || "#ffffff"}
                      onChange={(e) => handleColorChange("buttonTextColor", e.target.value)}
                      placeholder="#ffffff"
                      className="flex-1"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <Separator />

      <div className="space-y-4">
        <h4 className="text-sm font-semibold">Propriedades</h4>
        {Object.entries(component.props).map(([key, value]) => (
          <div key={key}>{renderPropInput(key, value)}</div>
        ))}
      </div>
    </div>
  )
}
