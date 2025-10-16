export type PageType = "landing" | "checkout" | "upsell" | "downsell"

export type ComponentType =
  // Atomic Components
  | "button"
  | "heading"
  | "text"
  | "image"
  | "spacer"
  | "divider"
  // Block Components
  | "hero"
  | "vsl"
  | "benefits"
  | "testimonials"
  | "pricing"
  | "faq"
  | "cta"
  | "guarantee"
  | "checkout-form"
  | "order-bump"
  | "upsell-offer"
  | "downsell-offer"

export interface BuilderComponent {
  id: string
  type: ComponentType
  label: string
  props: Record<string, any>
  order: number
  // Color customization
  backgroundColor?: string
  textColor?: string
  buttonColor?: string
  buttonTextColor?: string
  // Gradient support
  useGradient?: boolean
  gradientType?: "linear" | "radial"
  gradientDirection?: "to-r" | "to-l" | "to-t" | "to-b" | "to-br" | "to-bl" | "to-tr" | "to-tl"
  gradientFrom?: string
  gradientVia?: string
  gradientTo?: string
}

export interface FunnelPage {
  id: string
  type: PageType
  name: string
  components: BuilderComponent[]
}

export interface FunnelBuilder {
  pages: FunnelPage[]
  currentPageId: string
}

export const componentLibrary: Array<{
  type: ComponentType
  label: string
  icon: string
  category: "landing" | "checkout" | "upsell" | "downsell" | "common" | "atomic"
  defaultProps: Record<string, any>
  // Default gradient configuration
  defaultGradient?: {
    useGradient: boolean
    gradientType: "linear" | "radial"
    gradientDirection: string
    gradientFrom: string
    gradientVia?: string
    gradientTo: string
  }
}> = [
  // Atomic Components
  {
    type: "button",
    label: "Botão",
    icon: "square",
    category: "atomic",
    defaultProps: {
      text: "Clique Aqui",
      variant: "primary",
      size: "default",
      fullWidth: false,
    },
  },
  {
    type: "heading",
    label: "Título",
    icon: "heading",
    category: "atomic",
    defaultProps: {
      text: "Seu Título Aqui",
      level: "h2",
      align: "center",
    },
  },
  {
    type: "text",
    label: "Texto",
    icon: "type",
    category: "atomic",
    defaultProps: {
      content: "Seu texto aqui. Edite para personalizar.",
      align: "left",
      size: "default",
    },
  },
  {
    type: "image",
    label: "Imagem",
    icon: "image",
    category: "atomic",
    defaultProps: {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Imagem",
      width: "100%",
      height: "auto",
    },
  },
  {
    type: "spacer",
    label: "Espaçador",
    icon: "move-vertical",
    category: "atomic",
    defaultProps: {
      height: 40,
    },
  },
  {
    type: "divider",
    label: "Divisor",
    icon: "minus",
    category: "atomic",
    defaultProps: {
      style: "solid",
      thickness: 1,
    },
  },
  // Block Components
  {
    type: "hero",
    label: "Hero Section",
    icon: "layout-template",
    category: "landing",
    defaultProps: {
      headline: "Transforme Sua Vida Hoje",
      subheadline: "Descubra o método comprovado",
      ctaText: "Quero Começar Agora",
    },
  },
  {
    type: "vsl",
    label: "VSL Player",
    icon: "play-circle",
    category: "landing",
    defaultProps: {
      videoUrl: "",
      duration: "15:00",
      autoplay: false,
    },
  },
  {
    type: "benefits",
    label: "Benefícios",
    icon: "check-circle",
    category: "common",
    defaultProps: {
      title: "O Que Você Vai Receber",
      benefits: ["Benefício 1", "Benefício 2", "Benefício 3"],
    },
  },
  {
    type: "testimonials",
    label: "Depoimentos",
    icon: "message-square",
    category: "common",
    defaultProps: {
      title: "O Que Dizem Nossos Clientes",
      testimonials: [],
    },
  },
  {
    type: "pricing",
    label: "Preço",
    icon: "dollar-sign",
    category: "common",
    defaultProps: {
      price: 297,
      oldPrice: 497,
      installments: 12,
    },
  },
  {
    type: "faq",
    label: "Perguntas Frequentes",
    icon: "help-circle",
    category: "common",
    defaultProps: {
      title: "Dúvidas Frequentes",
      questions: [],
    },
  },
  {
    type: "cta",
    label: "Call to Action",
    icon: "arrow-right",
    category: "common",
    defaultProps: {
      text: "Garantir Minha Vaga Agora",
      variant: "primary",
    },
  },
  {
    type: "guarantee",
    label: "Garantia",
    icon: "shield-check",
    category: "common",
    defaultProps: {
      days: 7,
      text: "Garantia Incondicional",
    },
  },
  {
    type: "checkout-form",
    label: "Formulário Checkout",
    icon: "credit-card",
    category: "checkout",
    defaultProps: {
      fields: ["name", "email", "phone", "cpf"],
      paymentMethods: ["credit-card", "pix"],
    },
  },
  {
    type: "order-bump",
    label: "Order Bump",
    icon: "plus-circle",
    category: "checkout",
    defaultProps: {
      product: "Bônus Exclusivo",
      price: 47,
      checked: false,
    },
  },
  {
    type: "upsell-offer",
    label: "Oferta Upsell",
    icon: "trending-up",
    category: "upsell",
    defaultProps: {
      product: "Upgrade Premium",
      price: 97,
      oldPrice: 197,
      title: "Oferta Especial Por Tempo Limitado",
      subtitle: "Aproveite esta oportunidade única de fazer upgrade",
      benefits: [
        "Acesso completo ao conteúdo premium",
        "Suporte prioritário 24/7",
        "Atualizações vitalícias",
        "Bônus exclusivos",
      ],
      urgencyText: "Esta oferta expira em breve!",
      ctaText: "Sim! Quero Fazer Upgrade Agora",
      declineText: "Não, prefiro continuar com o plano básico",
    },
    defaultGradient: {
      useGradient: true,
      gradientType: "linear",
      gradientDirection: "to-br",
      gradientFrom: "#10b981",
      gradientVia: "#000000",
      gradientTo: "#10b981",
    },
  },
  {
    type: "downsell-offer",
    label: "Oferta Downsell",
    icon: "trending-down",
    category: "downsell",
    defaultProps: {
      product: "Versão Básica",
      price: 197,
      oldPrice: 297,
      title: "Oferta Especial de Última Chance",
      subtitle: "Entendemos que o investimento pode ser alto. Por isso, preparamos uma oferta mais acessível",
      benefits: [
        "Acesso completo ao conteúdo principal",
        "Suporte por e-mail por 6 meses",
        "Atualizações gratuitas",
        "Garantia de 7 dias",
      ],
      urgencyText: "Esta é sua última oportunidade de garantir acesso com desconto especial!",
      warningText: "Esta oferta não estará disponível novamente",
      warningSubtext: "Aproveite agora ou perderá esta oportunidade única",
      ctaText: "Sim! Quero Garantir com Desconto",
      declineText: "Não, prefiro não aproveitar",
    },
    defaultGradient: {
      useGradient: true,
      gradientType: "linear",
      gradientDirection: "to-br",
      gradientFrom: "#f97316",
      gradientVia: "#000000",
      gradientTo: "#f97316",
    },
  },
]

export const createDefaultPage = (type: PageType): FunnelPage => {
  const pageTemplates: Record<PageType, BuilderComponent[]> = {
    landing: [
      {
        id: "hero-1",
        type: "hero",
        label: "Hero Section",
        props: componentLibrary.find((c) => c.type === "hero")!.defaultProps,
        order: 0,
      },
      {
        id: "vsl-1",
        type: "vsl",
        label: "VSL Player",
        props: componentLibrary.find((c) => c.type === "vsl")!.defaultProps,
        order: 1,
      },
      {
        id: "benefits-1",
        type: "benefits",
        label: "Benefícios",
        props: componentLibrary.find((c) => c.type === "benefits")!.defaultProps,
        order: 2,
      },
      {
        id: "cta-1",
        type: "cta",
        label: "Call to Action",
        props: componentLibrary.find((c) => c.type === "cta")!.defaultProps,
        order: 3,
      },
    ],
    checkout: [
      {
        id: "checkout-form-1",
        type: "checkout-form",
        label: "Formulário Checkout",
        props: componentLibrary.find((c) => c.type === "checkout-form")!.defaultProps,
        order: 0,
      },
      {
        id: "order-bump-1",
        type: "order-bump",
        label: "Order Bump",
        props: componentLibrary.find((c) => c.type === "order-bump")!.defaultProps,
        order: 1,
      },
    ],
    upsell: [
      {
        id: "upsell-offer-1",
        type: "upsell-offer",
        label: "Oferta Upsell",
        props: componentLibrary.find((c) => c.type === "upsell-offer")!.defaultProps,
        order: 0,
        ...componentLibrary.find((c) => c.type === "upsell-offer")!.defaultGradient,
      },
    ],
    downsell: [
      {
        id: "downsell-offer-1",
        type: "downsell-offer",
        label: "Oferta Downsell",
        props: componentLibrary.find((c) => c.type === "downsell-offer")!.defaultProps,
        order: 0,
        ...componentLibrary.find((c) => c.type === "downsell-offer")!.defaultGradient,
      },
    ],
  }

  return {
    id: `${type}-${Date.now()}`,
    type,
    name: type.charAt(0).toUpperCase() + type.slice(1),
    components: pageTemplates[type] || [],
  }
}
