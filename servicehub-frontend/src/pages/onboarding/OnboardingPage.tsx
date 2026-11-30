
import { ArrowLeft, Building2, Store, Layers } from 'lucide-react'

import DynamicForm from '../../components/forms/DynamicForm'
import { shopSetupConfig } from '../../config/shopSetup.config'
import { companySetupConfig } from '../../config/companySetup.config'

import type { FormValues } from '../../types/form.types'
import type { WorkspaceType } from '../../types/dashboard.types'

interface OnboardingPageProps {
  workspace: WorkspaceType
  onBack: () => void
  onComplete: (values: FormValues) => void
}

export default function OnboardingPage({
  workspace,
  onBack,
  onComplete,
}: OnboardingPageProps) {
  const config =
    workspace === 'shop' ? shopSetupConfig : companySetupConfig

  const handleSubmit = (values: FormValues) => {
    console.log('Workspace setup values:', values)

    alert(
      workspace === 'shop'
        ? 'Shop setup completed successfully!'
        : 'Company setup completed successfully!'
    )

    onComplete(values)
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="flex h-20 items-center justify-between border-b border-border bg-surface px-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <Layers size={23} />
          </div>

          <span className="text-xl font-bold text-text-primary">
            ServiceHub
          </span>
        </div>

        <span className="text-sm text-text-secondary">
          Workspace Setup
        </span>
      </header>

      <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to workspace selection
        </button>

        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {workspace === 'shop' ? (
              <Store size={28} />
            ) : (
              <Building2 size={28} />
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-primary">
              {workspace === 'shop'
                ? 'Shop / Small Business'
                : 'Company / Enterprise'}
            </p>

            <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Workspace Information
            </h1>
          </div>
        </div>

        <DynamicForm
          config={config}
          onSubmit={handleSubmit}
        />
      </div>
    </main>
  )
}
