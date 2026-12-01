import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Eye,
  EyeOff,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
} from 'lucide-react'

import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

interface LoginPageProps {
  onLogin: (email: string) => boolean
}

export default function LoginPage({ onLogin }: LoginPageProps) { 
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const authenticated = onLogin(email)

    if (!authenticated) {
      setMessage(
        'No demo account found. Please enter a registered demo email.'
      )
      return
    }

    setMessage('')
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">

      {/* LEFT BRANDING SECTION */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-secondary p-10 text-white lg:flex xl:p-16">

        {/* Decorative background */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
            <Layers size={25} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            ServiceHub
          </span>
        </div>

        {/* Main branding */}
        <div className="relative z-10 max-w-xl space-y-6">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100">
            <Zap size={16} />
            All your business operations in one place
          </div>

          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            One platform.
            <span className="block text-blue-300">
              Every business need.
            </span>
          </h1>

          <p className="max-w-md text-base leading-7 text-slate-300">
            Manage your business, teams, customers and services
            with one powerful and unified platform.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 gap-4 pt-4">

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/10 p-2">
                <ShieldCheck size={20} />
              </div>
              <span className="text-sm text-slate-200">
                Secure platform
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/10 p-2">
                <Users size={20} />
              </div>
              <span className="text-sm text-slate-200">
                Team management
              </span>
            </div>

          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          © 2026 ServiceHub. All rights reserved.
        </p>

      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">

        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <Layers size={23} />
            </div>

            <span className="text-xl font-bold text-text-primary">
              ServiceHub
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary">
              Welcome back!
            </h2>

            <p className="text-sm text-text-secondary">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <Input
              label="Email address"
              type="email"
              placeholder="you@company.com"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setMessage('')
              }}
            />

            {/* Password */}
            <div className="space-y-1.5">

              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="text-sm font-medium text-text-primary"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => setMessage(
                    'Password reset flow will be connected later.'
                  )}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setMessage('')
                  }}
                  className="pr-12"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-primary"
              />

              <label
                htmlFor="remember-me"
                className="cursor-pointer text-sm text-text-secondary"
              >
                Remember me
              </label>
            </div>

            {/* Feedback */}
            {message && (
              <div
                role="status"
                className="rounded-lg border border-border bg-background p-3 text-sm text-text-secondary"
              >
                {message}
              </div>
            )}
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="mb-2 text-xs font-semibold text-text-primary">
                Demo accounts (use any password)
              </p>

              <div className="space-y-1 text-xs text-text-secondary">
                <p>Owner: owner@servicehub.demo</p>
                <p>HR: hr@servicehub.demo</p>
                <p>Manager: manager@servicehub.demo</p>
                <p>Employee: employee@servicehub.demo</p>
              </div>
            </div>
            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
            >
              Sign In
              <ArrowRight size={18} />
            </Button>

          </form>

          {/* Registration link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-text-secondary">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMessage(
                  'Registration flow will be connected later.'
                )}
                className="font-semibold text-primary hover:underline"
              >
                Create an account
              </button>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-xs text-text-secondary">
              Secure business management platform
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}