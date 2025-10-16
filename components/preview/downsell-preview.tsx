// ia-builder (2)/components/preview/downsell-preview.tsx
"use client"

import type React from "react"

import type { BuilderComponent } from "@/lib/funnel-builder"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, TrendingDown, AlertCircle, ArrowRight, Star, ShieldCheck } from "lucide-react"
import { getComponentStyles, getButtonStyles } from "@/lib/gradient-utils"

interface DownsellPreviewProps {
  components: BuilderComponent[]
  funnelData?: {
    downsellPrice: number
    productName: string
  }
}

export function DownsellPreview({ components, funnelData }: DownsellPreviewProps) {
  const renderComponent = (component: BuilderComponent) => {
    // REMOVIDA a função getStyles local
    // AGORA usando as funções importadas
    const styles = getComponentStyles(component)
    const buttonStyles = getButtonStyles(component)

    switch (component.type) {
      case "button":
        return (
          <div key={component.id} className="py-4 px-4 flex justify-center" style={styles}>
            <Button
              size={component.props.size || "default"}
              className={component.props.fullWidth ? "w-full max-w-md" : ""}
              style={buttonStyles}
            >
              {component.props.text}
            </Button>
          </div>
        )

      case "heading":
        const HeadingTag = component.props.level || "h2"
        const headingClasses = {
          h1: "text-5xl font-bold",
          h2: "text-4xl font-bold",
          h3: "text-3xl font-semibold",
          h4: "text-2xl font-semibold",
          h5: "text-xl font-medium",
          h6: "text-lg font-medium",
        }
        return (
          <div key={component.id} className="py-4 px-4" style={styles}>
            <HeadingTag
              className={`${headingClasses[component.props.level as keyof typeof headingClasses]} text-${component.props.align || "center"}`}
              style={{ color: component.textColor }}
            >
              {component.props.text}
            </HeadingTag>
          </div>
        )

      case "text":
        const sizeClasses = {
          small: "text-sm",
          default: "text-base",
          large: "text-lg",
        }
        return (
          <div key={component.id} className="py-4 px-4" style={styles}>
            <p
              className={`${sizeClasses[component.props.size as keyof typeof sizeClasses] || "text-base"} text-${component.props.align || "left"} max-w-3xl mx-auto`}
              style={{ color: component.textColor }}
            >
              {component.props.content}
            </p>
          </div>
        )

      case "image":
        return (
          <div key={component.id} className="py-4 px-4" style={styles}>
            <div className="max-w-4xl mx-auto">
              <img
                src={component.props.src || "/placeholder.svg"}
                alt={component.props.alt}
                style={{
                  width: component.props.width,
                  height: component.props.height,
                }}
                className="rounded-lg"
              />
            </div>
          </div>
        )

      case "spacer":
        return (
          <div
            key={component.id}
            style={{
              height: `${component.props.height}px`,
              ...styles,
            }}
          />
        )

      case "divider":
        return (
          <div key={component.id} className="py-4 px-4" style={styles}>
            <hr
              className="max-w-4xl mx-auto"
              style={{
                borderStyle: component.props.style || "solid",
                borderWidth: `${component.props.thickness || 1}px`,
                borderColor: component.textColor || "#e5e7eb",
              }}
            />
          </div>
        )

      case "downsell-offer":
        return (
          <div key={component.id} className="py-8 px-4">
            <Card className="p-8 border-2 border-orange-500/20 max-w-3xl mx-auto" style={styles}>
              <div className="text-center mb-6">
                <Badge className="mb-4 bg-orange-500">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  Última Chance
                </Badge>
                <h2 className="text-2xl font-bold mb-2" style={{ color: component.textColor }}>
                  {component.props.title || "Oferta Especial de Última Chance"}
                </h2>
                <p className="text-muted-foreground" style={{ color: component.textColor }}>
                  {component.props.subtitle ||
                    "Entendemos que o investimento pode ser alto. Por isso, preparamos uma oferta mais acessível"}
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4" style={{ color: component.textColor }}>
                  {component.props.product || "Versão Básica"}
                </h3>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-bold text-orange-600 dark:text-orange-500">
                    R$ {component.props.price || 197}
                  </span>
                  {component.props.oldPrice && (
                    <span className="text-lg text-muted-foreground line-through">R$ {component.props.oldPrice}</span>
                  )}
                  {component.props.oldPrice && (
                    <Badge variant="secondary">
                      {Math.round(
                        ((component.props.oldPrice - component.props.price) / component.props.oldPrice) * 100,
                      )}
                      % OFF
                    </Badge>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {(
                    component.props.benefits || [
                      "Acesso completo ao conteúdo principal",
                      "Suporte por e-mail por 6 meses",
                      "Atualizações gratuitas",
                      "Garantia de 7 dias",
                    ]
                  ).map((benefit: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span style={{ color: component.textColor }}>{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 mb-6">
                  <p className="text-center font-semibold text-orange-700 dark:text-orange-500">
                    {component.props.urgencyText ||
                      "Esta é sua última oportunidade de garantir acesso com desconto especial!"}
                  </p>
                </div>

                <div className="space-y-3">
                  <Button className="w-full" size="lg" style={buttonStyles}>
                    {component.props.ctaText || "Sim! Quero Garantir com Desconto"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Não, prefiro não aproveitar
                  </Button>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground border-t pt-4">
                <p className="font-medium">
                  ⚠️ {component.props.warningText || "Esta oferta não estará disponível novamente"}
                </p>
                <p>Aproveite agora ou perderá esta oportunidade única</p>
              </div>
            </Card>
          </div>
        )

      case "benefits":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12" style={{ color: component.textColor }}>
                {component.props.title}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(component.props.benefits || []).map((benefit: string, idx: number) => (
                  <Card key={idx} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                        <CheckCircle className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{benefit}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )

      case "testimonials":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12" style={{ color: component.textColor }}>
                {component.props.title}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((idx) => (
                  <Card key={idx} className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    <p className="text-sm mb-4 text-muted-foreground">
                      "Produto incrível! Superou todas as minhas expectativas. Recomendo muito para quem busca
                      resultados reais."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20" />
                      <div>
                        <p className="font-medium text-sm">Cliente Satisfeito</p>
                        <p className="text-xs text-muted-foreground">Verificado</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )

      case "pricing":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-2xl mx-auto">
              <Card className="p-8 border-2 border-primary">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-4">Oferta Especial</h2>
                  <div className="flex items-baseline justify-center gap-3 mb-2">
                    {component.props.oldPrice && (
                      <span className="text-2xl text-muted-foreground line-through">R$ {component.props.oldPrice}</span>
                    )}
                    <span className="text-5xl font-bold text-primary">R$ {component.props.price}</span>
                  </div>
                  {component.props.installments && (
                    <p className="text-muted-foreground">
                      ou {component.props.installments}x de R${" "}
                      {Math.round(component.props.price / component.props.installments)}
                    </p>
                  )}
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Acesso imediato e vitalício</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Todas as atualizações incluídas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Suporte prioritário</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Garantia de satisfação</span>
                  </div>
                </div>

                <Button size="lg" className="w-full text-lg" style={buttonStyles}>
                  Garantir Minha Vaga Agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Card>
            </div>
          </section>
        )

      case "faq":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12" style={{ color: component.textColor }}>
                {component.props.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-4">
                {[
                  {
                    q: "Como funciona o acesso?",
                    a: "Após a confirmação do pagamento, você receberá um e-mail com suas credenciais de acesso imediatamente.",
                  },
                  {
                    q: "Qual é a garantia?",
                    a: "Oferecemos garantia incondicional de 7 dias. Se não ficar satisfeito, devolvemos 100% do seu investimento.",
                  },
                  {
                    q: "Posso parcelar?",
                    a: "Sim! Você pode parcelar em até 12x no cartão de crédito sem juros.",
                  },
                  {
                    q: "Preciso de conhecimento prévio?",
                    a: "Não! O conteúdo foi desenvolvido para pessoas de todos os níveis, do iniciante ao avançado.",
                  },
                ].map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )

      case "guarantee":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-3xl mx-auto">
              <Card className="p-8 bg-primary/5 border-primary/20">
                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                      <ShieldCheck className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{component.props.text}</h3>
                    <p className="text-muted-foreground mb-4">
                      Você tem {component.props.days} dias para testar sem compromisso. Se não gostar, devolvemos 100%
                      do seu dinheiro, sem perguntas.
                    </p>
                    <p className="text-sm font-medium">Risco zero para você. Todo o risco é nosso.</p>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        )

      case "cta":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6" style={{ color: component.textColor }}>
                Pronto para Começar?
              </h2>
              <p className="text-lg mb-8" style={{ color: component.textColor || "#6b7280" }}>
                Junte-se a milhares de pessoas que já transformaram suas vidas
              </p>
              <Button size="lg" className="text-lg px-8" style={buttonStyles}>
                {component.props.text}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </section>
        )

      default:
        return null
    }
  }

  const hasCustomComponents = components.some((c) => c.type !== "downsell-offer")

  if (hasCustomComponents) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500/5 via-background to-orange-500/10">
        {/* Alert Message */}
        <div className="text-center py-8 px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-500/10 mb-4">
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Espere! Não Vá Embora</h1>
          <p className="text-muted-foreground">Temos uma última oferta especial para você</p>
        </div>

        {/* Render custom components */}
        {components.sort((a, b) => a.order - b.order).map((component) => renderComponent(component))}
      </div>
    )
  }

  const downsellOffer = components.find((c) => c.type === "downsell-offer")

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500/5 via-background to-orange-500/10 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Alert Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-500/10 mb-4">
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Espere! Não Vá Embora</h1>
          <p className="text-muted-foreground">Temos uma última oferta especial para você</p>
        </div>

        {downsellOffer && renderComponent(downsellOffer)}
      </div>
    </div>
  )
}