'use client'

import { useState } from 'react'

import { Check } from 'lucide-react'


import NumberFlow from '@number-flow/react'



import { cn } from '@/lib/utils'

import { Switch, Button } from '@repo/shadcn'

const PLANS = [
  {
    name: 'Basic Plan',

    description: 'Ideal for small businesses',

    monthly: 29,

    yearly: 23,

    features: [
      'Unified dashboard',

      'Finance management module',

      'Inventory control',

      'Basic reporting and analytics',

      '10 user accounts',
    ],

    variant: 'outline' as const,
  },

  {
    name: 'Business Plan',

    description: 'For growing businesses',

    monthly: 59,

    yearly: 47,

    features: [
      'Everything in basic plan',

      'HR & payroll module',

      'Sales & CRM module',

      'Workflow automation',

      'Advanced analytics & reporting',
    ],

    variant: 'secondary' as const,

    featured: true,
  },

  {
    name: 'Premium Plan',

    description: 'Ideal for enterprises seeking',

    monthly: 99,

    yearly: 79,

    features: [
      'Everything in business plan',

      'Custom integrations',

      'AI-Driven recommendations',

      'Role based access control',

      'Unlimited user accounts',
    ],

    variant: 'outline' as const,
  },
]

export const GrowthPlans = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly')

  return (
    <section className="bg-background px-5 py-12 text-foreground sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Plans that grow your SASS.
        </h2>
        <p className="mb-5 max-w-prose text-pretty text-muted-foreground">
          Unlock potential with plans designed to fuel growth.
        </p>

        <div className="mb-8 flex w-fit items-center gap-3 rounded-lg border border-border bg-muted/50 px-3 py-2 sm:mb-10">
          <span className={cn('text-sm', billing === 'monthly' ? 'font-medium' : 'text-muted-foreground')}>
            Monthly
          </span>
          <Switch
            aria-label="Yearly billing"
            checked={billing === 'yearly'}
            className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent bg-neutral-400 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:bg-primary"
            thumbsClassName="pointer-events-none block size-4 translate-x-0.5 rounded-full bg-white transition-transform duration-150 data-checked:translate-x-4 motion-reduce:transition-none"
            onCheckedChange={(checked) => setBilling(checked ? 'yearly' : 'monthly')}
          />
          <span className={cn('text-sm', billing === 'yearly' ? 'font-medium' : 'text-muted-foreground')}>
            Yearly
          </span>
          <span className="rounded px-1.5 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-300">
            Save 20%
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'flex flex-col rounded-xl border bg-card p-5 text-card-foreground sm:p-6',
                plan.featured ? 'border-primary/60' : 'border-border'
              )}
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-xl font-medium text-muted-foreground">$</span>
                <span className="text-4xl font-semibold tracking-tight tabular-nums">
                  <NumberFlow
                    value={billing === 'monthly' ? plan.monthly : plan.yearly}
                  />
                </span>
                <span className="text-sm text-muted-foreground">/ month</span>
              </div>

              <Button
                variant={plan.featured ? 'default' : plan.variant}
                className="mb-6 h-10 w-full rounded-md"
              >
                Select Plan
              </Button>

              <ul className="space-y-3 border-t border-border pt-5 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
