
import { useState } from 'react'
import {
  Layers,
  ArrowRight,
  Store,
  Building2,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
} from 'lucide-react'

import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

type WorkspaceType = 'shop' | 'company'
interface WelcomePageProps {
  onWorkspaceSelected: (workspace: 'shop' | 'company') => void
}
export default function WelcomePage({ onWorkspaceSelected}: WelcomePageProps) {
  const [step, setStep] = useState<'welcome' | 'workspace'>('welcome')
  const [workspace, setWorkspace] = useState<WorkspaceType | null>(null)
  const handleContinue = () => {
  if (!workspace) return
  onWorkspaceSelected(workspace)
 
   
    // Frontend demo only. Business setup will be built next.
    // alert(
    //   workspace === 'shop'
    //     ? 'Shop / Small Business selected!'
    //     : 'Company / Enterprise selected!'
    // )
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
          Business Management Platform
        </span>
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center px-5 py-12">
        {step === 'welcome' ? (
          <section className="mx-auto w-full max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles size={32} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Welcome to ServiceHub
            </p>

            <h1 className="text-3xl font-bold leading-tight text-text-primary sm:text-5xl">
              Everything your business needs,
              <span className="block text-primary">
                all in one place.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-text-secondary">
              Manage your customers, services, bookings, team and business
              operations from one simple and powerful platform.
            </p>

            <div className="mt-10 flex justify-center">
              <Button
                size="lg"
                onClick={() => setStep('workspace')}
              >
                Get Started
                <ArrowRight size={18} />
              </Button>
            </div>

            <div className="mt-16 grid gap-4 text-left sm:grid-cols-3">
              {[
                {
                  title: 'Manage Operations',
                  description: 'Keep your daily business activities organised.',
                },
                {
                  title: 'Manage Your Team',
                  description: 'Bring your people and work together.',
                },
                {
                  title: 'Grow Your Business',
                  description: 'Build a better experience for your customers.',
                },
              ].map((item) => (
                <Card key={item.title} padding="md">
                  <CheckCircle2 className="mb-3 text-primary" size={22} />
                  <h3 className="font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        ) : (
          <section className="mx-auto w-full max-w-3xl">
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
            >
              <ArrowLeft size={17} />
              Back
            </button>

            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                Let's get started
              </p>

              <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">
                What type of business do you run?
              </h1>

              <p className="mt-3 text-text-secondary">
                Choose a workspace to customise your ServiceHub experience.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setWorkspace('shop')}
                className={`rounded-2xl border-2 p-6 text-left transition ${
                  workspace === 'shop'
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-surface hover:border-primary/50'
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Store size={28} />
                  </div>

                  {workspace === 'shop' && (
                    <CheckCircle2 className="text-primary" size={23} />
                  )}
                </div>

                <h2 className="text-xl font-bold text-text-primary">
                  Shop / Small Business
                </h2>

                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  For shops, service providers, local businesses and small
                  teams managing customers, services and daily operations.
                </p>

                <p className="mt-5 text-sm font-semibold text-primary">
                  Ideal for individual business owners
                </p>
              </button>

              <button
                type="button"
                onClick={() => setWorkspace('company')}
                className={`rounded-2xl border-2 p-6 text-left transition ${
                  workspace === 'company'
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-surface hover:border-primary/50'
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 size={28} />
                  </div>

                  {workspace === 'company' && (
                    <CheckCircle2 className="text-primary" size={23} />
                  )}
                </div>

                <h2 className="text-xl font-bold text-text-primary">
                  Company / Enterprise
                </h2>

                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  For growing companies managing employees, departments, HR,
                  payroll, roles and business operations.
                </p>

                <p className="mt-5 text-sm font-semibold text-primary">
                  Ideal for multi-team organisations
                </p>
              </button>
            </div>

            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                disabled={!workspace}
                onClick={handleContinue}
              >
                Continue
                <ArrowRight size={18} />
              </Button>
            </div>

            <p className="mt-5 text-center text-xs text-text-secondary">
              You can configure your business details in the next step.
            </p>
          </section>
        )}
      </div>
    </main>
  )
}
