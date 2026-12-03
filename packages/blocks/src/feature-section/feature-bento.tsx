import { Compass, MountainSnow, Rainbow } from 'lucide-react'

const metrics = [
  { label: 'Peaks Conquered', value: '2,847' },
  { label: 'Active Community', value: '18.2k+' },
  { label: 'Satisfaction Rate', value: '94%' },
]

export const FeatureBento = () => {
  return (
    <section className="bg-background px-5 py-12 text-foreground sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        <div className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-xl bg-slate-950 p-6 text-white sm:p-8 md:col-span-2 md:row-span-2">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200')] bg-cover bg-center opacity-60"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="mb-3 flex items-center gap-2 text-sm font-medium">
            <MountainSnow aria-hidden="true" className="size-4 text-sky-300" />
            Live Adventures
          </div>
          <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Explore Beyond Boundaries
          </h2>
          <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-slate-200 sm:text-base">
            Discover curated trails that challenge your limits and reconnect you with nature's raw beauty.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <Rainbow aria-hidden="true" className="mb-5 size-5 text-blue-700 dark:text-blue-300" />
          <h3 className="text-xl font-semibold tracking-tight">Instant Routes</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            AI-powered trail recommendations based on your skill level and preferences.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-muted/50 p-5 sm:p-6">
          <Compass aria-hidden="true" className="mb-5 size-5 text-blue-700 dark:text-blue-300" />
          <h3 className="text-xl font-semibold tracking-tight">Get Your Explorer Pass</h3>
          <p className="mt-1 text-sm text-muted-foreground">Join Now</p>
        </div>

        <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 md:col-span-3">
          {metrics.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse gap-1 bg-card p-5 sm:p-6">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
