"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { ProgressBar } from "@/components/molecules/progress-bar"
import { ChatMessage } from "@/components/molecules/chat-message"
import { QuizInput } from "@/components/molecules/quiz-input"
import { quizSteps, initialFunnelData, type FunnelData } from "@/lib/quiz-data"
import { Card } from "@/components/ui/card"

export function QuizSection() {
  const [currentStep, setCurrentStep] = useState(1)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [messages, setMessages] = useState<Array<{ type: "bot" | "user"; content: string }>>([])
  const [inputValue, setInputValue] = useState("")
  const [funnelData, setFunnelData] = useState<FunnelData>(initialFunnelData)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    // Initial bot message
    setMessages([
      {
        type: "bot",
        content:
          "Olá! Vou te ajudar a criar um funil completo com IA em apenas alguns minutos. Vamos começar? Qual é o nome da sua empresa/marca e qual o objetivo principal deste funil?",
      },
    ])
  }, [])

  useEffect(() => {
    // Auto-scroll to bottom
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = () => {
    if (!inputValue.trim()) return

    const userMessage = inputValue.trim()
    setMessages((prev) => [...prev, { type: "user", content: userMessage }])

    // Update funnel data based on current step and question
    updateFunnelData(userMessage)

    setInputValue("")

    setTimeout(() => {
      processNextQuestion(userMessage)
    }, 500)
  }

  const updateFunnelData = (answer: string) => {
    const step = currentStep
    const questionIdx = currentQuestionIndex

    if (step === 1 && questionIdx === 0) {
      setFunnelData((prev) => ({ ...prev, companyName: answer }))
    } else if (step === 2) {
      if (questionIdx === 0) setFunnelData((prev) => ({ ...prev, productName: answer }))
      if (questionIdx === 2) setFunnelData((prev) => ({ ...prev, productPrice: Number.parseInt(answer) || 297 }))
      if (questionIdx === 3) setFunnelData((prev) => ({ ...prev, promiseMain: answer }))
      if (questionIdx === 6) setFunnelData((prev) => ({ ...prev, guarantee: Number.parseInt(answer) || 7 }))
    } else if (step === 6 && questionIdx === 4) {
      const parts = answer.split(",")
      if (parts.length > 0) setFunnelData((prev) => ({ ...prev, orderBumpProduct: parts[0].trim() }))
      if (parts.length > 1) setFunnelData((prev) => ({ ...prev, orderBumpPrice: Number.parseInt(parts[1]) || 47 }))
    } else if (step === 7) {
      if (questionIdx === 0) setFunnelData((prev) => ({ ...prev, productPrice: Number.parseInt(answer) || 297 }))
      if (questionIdx === 1) setFunnelData((prev) => ({ ...prev, downsellPrice: Number.parseInt(answer) || 197 }))
      if (questionIdx === 2) setFunnelData((prev) => ({ ...prev, upsellProduct: answer }))
      if (questionIdx === 3) setFunnelData((prev) => ({ ...prev, upsellPrice: Number.parseInt(answer) || 97 }))
      if (questionIdx === 4) setFunnelData((prev) => ({ ...prev, installments: Number.parseInt(answer) || 12 }))
    } else if (step === 8 && questionIdx === 1) {
      setFunnelData((prev) => ({
        ...prev,
        paymentMethods: answer
          .toLowerCase()
          .split(",")
          .map((m) => m.trim()),
      }))
    }
  }

  const processNextQuestion = (answer: string) => {
    const currentStepData = quizSteps[currentStep - 1]
    const nextQuestionIndex = currentQuestionIndex + 1

    if (nextQuestionIndex < currentStepData.questions.length) {
      // More questions in current step
      setCurrentQuestionIndex(nextQuestionIndex)
      setMessages((prev) => [...prev, { type: "bot", content: currentStepData.questions[nextQuestionIndex] }])
    } else {
      // Move to next step
      if (currentStep < quizSteps.length) {
        const nextStep = currentStep + 1
        setCurrentStep(nextStep)
        setCurrentQuestionIndex(0)
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            content: `Ótimo! Agora vamos para a etapa ${nextStep}: ${quizSteps[nextStep - 1].label}. ${quizSteps[nextStep - 1].questions[0]}`,
          },
        ])
      } else {
        // Quiz completed
        setQuizCompleted(true)
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            content:
              'Perfeito! Coletei todas as informações necessárias. Agora vou gerar seu funil automatizado. Clique em "Ir para o Builder" para visualizar e personalizar seu funil.',
          },
        ])
      }
    }
  }

  return (
    <section className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-balance">Crie seu Funil de Vendas com IA</h1>
          <p className="text-muted-foreground text-lg">
            Responda algumas perguntas e deixe a IA criar seu funil completo
          </p>
          <button
            onClick={() => router.push("/builder")}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground underline transition-colors"
          >
            Pular para o Builder (Teste)
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <ProgressBar currentStep={currentStep} totalSteps={quizSteps.length} steps={quizSteps} />
        </div>

        {/* Chat Container */}
        <Card className="bg-card border-border p-6 mb-6">
          <div ref={chatContainerRef} className="min-h-[400px] max-h-[500px] overflow-y-auto mb-6 pr-2">
            {messages.map((message, index) => (
              <ChatMessage key={index} type={message.type} content={message.content} />
            ))}
          </div>

          {/* Input */}
          {!quizCompleted && <QuizInput value={inputValue} onChange={setInputValue} onSubmit={handleSubmit} />}

          {quizCompleted && (
            <div className="flex justify-center">
              <button
                onClick={() => {
                  console.log("[v0] Quiz completed, funnel data:", funnelData)
                  router.push("/builder")
                }}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Ir para o Builder
              </button>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
