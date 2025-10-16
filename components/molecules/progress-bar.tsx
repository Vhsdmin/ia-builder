"use client"

import { StepIndicator } from "@/components/atoms/step-indicator"

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  steps: Array<{ label: string }>
}

export function ProgressBar({ currentStep, totalSteps, steps }: ProgressBarProps) {
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div className="relative w-full">
      <div className="flex justify-between items-start relative">
        {/* Progress Line */}
        <div className="absolute top-5 left-[30px] right-[30px] h-0.5 bg-border">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const stepNumber = index + 1
          let status: "completed" | "active" | "pending" = "pending"

          if (stepNumber < currentStep) status = "completed"
          else if (stepNumber === currentStep) status = "active"

          return <StepIndicator key={stepNumber} stepNumber={stepNumber} label={step.label} status={status} />
        })}
      </div>
    </div>
  )
}
