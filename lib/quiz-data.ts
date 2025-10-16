export interface QuizStep {
  label: string
  questions: string[]
}

export const quizSteps: QuizStep[] = [
  {
    label: "Contexto",
    questions: [
      "Qual é o nome da sua empresa/marca?",
      "Qual o objetivo principal deste funil?",
      "Qual meta de resultado você considera sucesso?",
    ],
  },
  {
    label: "Produto",
    questions: [
      "Qual o nome do seu produto ou serviço?",
      "Qual categoria ele se encaixa?",
      "Qual o ticket médio? (apenas o número)",
      "Qual a promessa principal?",
      "Liste as 3 principais dores que resolve",
      "Quais as objeções mais comuns?",
      "Oferece garantia? Por quantos dias?",
    ],
  },
  {
    label: "Persona",
    questions: [
      "Seu público é B2B ou B2C?",
      "Qual o nível de consciência?",
      "Qual a faixa etária?",
      "Qual o gênero predominante?",
      "Qual a região?",
      "Qual o poder aquisitivo?",
      "Qual tom de comunicação?",
    ],
  },
  {
    label: "Referências",
    questions: ["URLs de concorrentes?", "Materiais de referência?", "Referências visuais?", "Palavras proibidas?"],
  },
  {
    label: "Marca",
    questions: ["Cores da marca?", "Tipografia?", "Tom de voz?", "Logo?"],
  },
  {
    label: "Páginas",
    questions: [
      "VSL na landing?",
      "Duração da VSL?",
      "Blocos obrigatórios?",
      "Exit intent?",
      "Terá Order Bump? Qual produto e preço?",
    ],
  },
  {
    label: "Preços",
    questions: [
      "Preço principal? (apenas o número)",
      "Preço Downsell? (apenas o número)",
      "Produto Upsell?",
      "Preço Upsell? (apenas o número)",
      "Parcelamento em quantas vezes?",
      "Limite de vagas?",
    ],
  },
  {
    label: "Checkout",
    questions: [
      "Campos obrigatórios no checkout?",
      "Métodos de pagamento? (PIX, Cartão, Boleto)",
      "Upsell em 1-clique?",
      "Layout preferido?",
      "Webhooks?",
    ],
  },
  {
    label: "Tracking",
    questions: ["Pixel Meta?", "Google Analytics?", "Domínio próprio?", "CRM/Email?", "WhatsApp?"],
  },
  {
    label: "Revisão",
    questions: ["Tudo correto?", "Template base?", "Ajustes finais?"],
  },
]

export interface FunnelData {
  companyName: string
  productName: string
  productPrice: number
  downsellPrice: number
  upsellPrice: number
  upsellProduct: string
  orderBumpPrice: number
  orderBumpProduct: string
  guarantee: number
  installments: number
  promiseMain: string
  paymentMethods: string[]
  [key: string]: string | number | string[]
}

export const initialFunnelData: FunnelData = {
  companyName: "",
  productName: "",
  productPrice: 297,
  downsellPrice: 197,
  upsellPrice: 97,
  upsellProduct: "",
  orderBumpPrice: 47,
  orderBumpProduct: "",
  guarantee: 7,
  installments: 12,
  promiseMain: "",
  paymentMethods: [],
}
