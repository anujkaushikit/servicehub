
import { Check } from 'lucide-react'

export interface StepItem {
  id: string
  title: string
  description?: string
}

interface FormStepperProps {
  steps: StepItem[]
  currentStep: number
}

export default function FormStepper({
  steps,
  currentStep,
}: FormStepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-start justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep

          return (
            <div
              key={step.id}
              className="flex flex-1 flex-col items-center"
            >
              <div className="flex w-full items-center">
                {index > 0 && (
                  <div
                    className={`h-1 flex-1 ${
                      isCompleted
                        ? 'bg-primary'
                        : 'bg-border'
                    }`}
                  />
                )}

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                    isCompleted
                      ? 'border-primary bg-primary text-white'
                      : isActive
                        ? 'border-primary bg-surface text-primary'
                        : 'border-border bg-surface text-text-secondary'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={18} />
                  ) : (
                    <span className="text-sm font-semibold">
                      {index + 1}
                    </span>
                  )}
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 ${
                      isCompleted
                        ? 'bg-primary'
                        : 'bg-border'
                    }`}
                  />
                )}
              </div>

              <div className="mt-3 px-1 text-center">
                <p
                  className={`text-sm font-semibold ${
                    isActive || isCompleted
                      ? 'text-text-primary'
                      : 'text-text-secondary'
                  }`}
                >
                  {step.title}
                </p>

                {step.description && (
                  <p className="mt-1 hidden text-xs text-text-secondary sm:block">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
