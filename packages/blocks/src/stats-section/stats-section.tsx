'use client'
import React from 'react'
import { motion } from 'motion/react'

const stats = [
  { label: 'Founded', value: '2023' },
  { label: 'Remote', value: '100%' },
  { label: 'Capital', value: '$2.5M' },
  { label: 'Partners', value: '50+' },
]

export const StatsSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 px-5 py-12 text-white sm:px-8 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(125%_125%_at_50%_10%,transparent_40%,rgba(102,51,238,0.45)_100%)]" />
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <span className="text-xs font-medium text-zinc-300">
              Agency Metrics
            </span>
            <h2 className="text-balance text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Our Existence <br />
              <span className="text-zinc-400">Explained.</span>
            </h2>
            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  <div className="mb-1 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-zinc-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-20 bg-linear-to-tr from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-3xl pointer-events-none" />
            <div className="space-y-8 relative z-10">
              <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed text-pretty font-medium">
                We recognized a demand for solutions that empower enterprises to
                distill exponential information into its purest and most
                simplistic form.
              </p>
              <div className="h-px w-20 bg-zinc-800" />
              <p className="text-lg text-zinc-500 leading-relaxed text-pretty">
                Looking at the market, we encountered software solutions that
                struggled to handle considerable, ever-changing data
                complexities. We saw tools that needed to be faster, more
                convenient, and more precise for effective deployment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
