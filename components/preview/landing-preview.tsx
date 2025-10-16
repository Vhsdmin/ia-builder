"use client"

import type React from "react"

import type { BuilderComponent } from "@/lib/funnel-builder"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, Play, ShieldCheck, Star, ArrowRight } from "lucide-react"
import { getComponentStyles, getButtonStyles } from "@/lib/gradient-utils"

interface LandingPreviewProps {
  components: BuilderComponent[]
  funnelData?: {
    productName: string
    productPrice: number
    companyName: string
  }
}

export function LandingPreview({ components, funnelData }: LandingPreviewProps) {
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

      case "hero":
        return (
          <section key={component.id} className="py-20 px-4 text-center" style={styles}>
            <div className="max-w-4xl mx-auto">
              <Badge className="mb-4" variant="secondary">
                Novidade
              </Badge>
              <h1 className="text-5xl font-bold mb-6 text-balance" style={{ color: component.textColor }}>
                {component.props.headline}
              </h1>
              <p className="text-xl mb-8 text-balance" style={{ color: component.textColor || "#6b7280" }}>
                {component.props.subheadline}
              </p>
              <Button size="lg" className="text-lg px-8" style={buttonStyles}>
                {component.props.ctaText}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </section>
        )

      case "vsl":
        return (
          <section key={component.id} className="py-16 px-4" style={styles}>
            <div className="max-w-4xl mx-auto">
              <Card className="aspect-video bg-black/90 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="relative z-10 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 backdrop-blur-sm mb-4 cursor-pointer hover:bg-primary/30 transition-colors">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                  <p className="text-white/80 text-sm">{component.props.videoUrl || "Clique para assistir o vídeo"}</p>
                  {component.props.duration && (
                    <p className="text-white/60 text-xs mt-2">Duração: {component.props.duration}</p>
                  )}
                </div>
              </Card>
            </div>
          </section>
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

  return (
    <div className="min-h-screen bg-background">
      {components.sort((a, b) => a.order - b.order).map((component) => renderComponent(component))}

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-sm text-muted-foreground">
        <p>© 2025 {funnelData?.companyName || "Sua Empresa"}. Todos os direitos reservados.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="hover:text-foreground transition-colors">
            Termos de Uso
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Política de Privacidade
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Contato
          </a>
        </div>
      </footer>
    </div>
  )
}