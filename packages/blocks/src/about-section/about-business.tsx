'use client'

import { Globe2, Layers3 } from 'lucide-react'
import { Button } from '@repo/shadcn'

export const AboutBusiness = () => {
  return (
    <section className="bg-background px-5 py-12 text-foreground sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                <div>
                  <div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">25+</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Years of Trust
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                <div>
                  <div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">12</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Global Offices
                  </div>
                </div>
              </div>
              <div className="col-span-2 aspect-2/1 overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200"
                  className="object-cover size-full"
                  alt="Corporate"
                />
              </div>
            </div>
          </div>

          <div className="order-1 space-y-6 lg:order-2">
            <div className="space-y-2">
              <span className="text-xs font-medium text-muted-foreground">
                Corporate Overview
              </span>
              <h2 className="text-balance text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                A legacy of leadership and strategic impact.
              </h2>
            </div>
            <div className="space-y-4 border-t border-border pt-5">
              <div className="flex gap-3">
                <Globe2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <h3 className="mb-1 font-semibold tracking-tight">
                    Global Perspective
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    Leveraging international insights to solve local
                    complexities with precision and scale.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Layers3 aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <h3 className="mb-1 font-semibold tracking-tight">
                    Operational Excellence
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    Optimizing corporate structures to foster long-term
                    resilience and shareholder value.
                  </p>
                </div>
              </div>
            </div>
            <Button className="h-10 rounded-md px-4">Our Executive Team</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
