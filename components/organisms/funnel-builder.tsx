"use client"

import { useState } from "react"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ComponentPalette } from "@/components/molecules/component-palette"
import { CanvasArea } from "@/components/molecules/canvas-area"
import { PropertiesPanel } from "@/components/molecules/properties-panel"
import { LandingPreview } from "@/components/preview/landing-preview"
import { CheckoutPreview } from "@/components/preview/checkout-preview"
import { UpsellPreview } from "@/components/preview/upsell-preview"
import { DownsellPreview } from "@/components/preview/downsell-preview"
import {
  type FunnelBuilder,
  type BuilderComponent,
  type PageType,
  type ComponentType,
  createDefaultPage,
  componentLibrary,
} from "@/lib/funnel-builder"
import { Eye, Save, ArrowLeft } from "lucide-react"

export function FunnelBuilderComponent() {
  const [builder, setBuilder] = useState<FunnelBuilder>(() => {
    const landingPage = createDefaultPage("landing")
    const checkoutPage = createDefaultPage("checkout")
    const upsellPage = createDefaultPage("upsell")
    const downsellPage = createDefaultPage("downsell")

    return {
      pages: [landingPage, checkoutPage, upsellPage, downsellPage],
      currentPageId: landingPage.id,
    }
  })

  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  const currentPage = builder.pages.find((p) => p.id === builder.currentPageId)!
  const selectedComponent = currentPage.components.find((c) => c.id === selectedComponentId) || null

  const handleAddComponent = (type: ComponentType) => {
    const componentDef = componentLibrary.find((c) => c.type === type)
    if (!componentDef) return

    const newComponent: BuilderComponent = {
      id: `${type}-${Date.now()}`,
      type,
      label: componentDef.label,
      props: { ...componentDef.defaultProps },
      order: currentPage.components.length,
      ...(componentDef.useGradient && {
        useGradient: componentDef.useGradient,
        gradientType: componentDef.gradientType,
        gradientDirection: componentDef.gradientDirection,
        gradientFrom: componentDef.gradientFrom,
        gradientVia: componentDef.gradientVia,
        gradientTo: componentDef.gradientTo,
      }),
    }

    setBuilder((prev) => ({
      ...prev,
      pages: prev.pages.map((page) =>
        page.id === prev.currentPageId ? { ...page, components: [...page.components, newComponent] } : page,
      ),
    }))
  }

  const handleDeleteComponent = (id: string) => {
    setBuilder((prev) => ({
      ...prev,
      pages: prev.pages.map((page) =>
        page.id === prev.currentPageId
          ? {
              ...page,
              components: page.components.filter((c) => c.id !== id).map((c, idx) => ({ ...c, order: idx })),
            }
          : page,
      ),
    }))
    if (selectedComponentId === id) {
      setSelectedComponentId(null)
    }
  }

  const handleReorderComponents = (components: BuilderComponent[]) => {
    setBuilder((prev) => ({
      ...prev,
      pages: prev.pages.map((page) => (page.id === prev.currentPageId ? { ...page, components } : page)),
    }))
  }

  const handleUpdateComponent = (id: string, props: Record<string, any>, colors?: Partial<BuilderComponent>) => {
    console.log("[v0] Updating component:", id, "props:", props, "colors:", colors)

    setBuilder((prev) => ({
      ...prev,
      pages: prev.pages.map((page) =>
        page.id === prev.currentPageId
          ? {
              ...page,
              components: page.components.map((c) => {
                if (c.id === id) {
                  const updated = {
                    ...c,
                    props,
                    // Apply all color properties if provided
                    ...(colors && colors),
                  }
                  console.log("[v0] Updated component:", updated)
                  return updated
                }
                return c
              }),
            }
          : page,
      ),
    }))
  }

  const handlePageChange = (pageType: PageType) => {
    const page = builder.pages.find((p) => p.type === pageType)
    if (page) {
      setBuilder((prev) => ({ ...prev, currentPageId: page.id }))
      setSelectedComponentId(null)
    }
  }

  const renderPreview = () => {
    switch (currentPage.type) {
      case "landing":
        return <LandingPreview components={currentPage.components} />
      case "checkout":
        return <CheckoutPreview components={currentPage.components} />
      case "upsell":
        return <UpsellPreview components={currentPage.components} />
      case "downsell":
        return <DownsellPreview components={currentPage.components} />
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Preview não disponível</p>
          </div>
        )
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h1 className="text-xl font-bold">Funnel Builder</h1>
            <p className="text-sm text-muted-foreground">Editor Visual de Funis</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPreviewOpen(true)}>
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button size="sm">
            <Save className="w-4 h-4 mr-2" />
            Salvar
          </Button>
        </div>
      </header>

      {/* Page Tabs */}
      <div className="border-b border-border px-6">
        <Tabs value={currentPage.type} onValueChange={(value) => handlePageChange(value as PageType)}>
          <TabsList className="h-12">
            <TabsTrigger value="landing">Landing Page</TabsTrigger>
            <TabsTrigger value="checkout">Checkout</TabsTrigger>
            <TabsTrigger value="upsell">Upsell</TabsTrigger>
            <TabsTrigger value="downsell">Downsell</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Main Builder Area */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          {/* Component Palette */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <div className="h-full overflow-y-auto border-r border-border">
              <ComponentPalette currentPageType={currentPage.type} onAddComponent={handleAddComponent} />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Canvas Area */}
          <ResizablePanel defaultSize={55} minSize={40}>
            <CanvasArea
              components={currentPage.components}
              selectedComponentId={selectedComponentId}
              onSelectComponent={setSelectedComponentId}
              onDeleteComponent={handleDeleteComponent}
              onReorderComponents={handleReorderComponents}
              onDropComponent={handleAddComponent}
            />
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Properties Panel */}
          <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
            <div className="h-full overflow-y-auto border-l border-border">
              <PropertiesPanel component={selectedComponent} onUpdateComponent={handleUpdateComponent} />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-6xl h-[90vh] p-0">
          <DialogHeader className="px-6 py-4 border-b">
            <DialogTitle>Preview: {currentPage.name}</DialogTitle>
          </DialogHeader>
          <div className="overflow-y-auto h-full">{renderPreview()}</div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
