import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { HeroJourney } from '@/components/marketing/HeroJourney'
import { Logo } from '@/components/ui/Logo'

const JOURNEY = [
  { key: 'upload', label: 'Step 1 · Upload', title: 'bracket-v3.stl', detail: 'Analyzed in your browser in under a second.' },
  { key: 'quote', label: 'Step 2 · Price', title: 'Nylon PA12 · $18.40', detail: 'Compared across seven materials, with the full breakdown.' },
  { key: 'print', label: 'Step 3 · Print', title: 'Approved and printing', detail: 'An engineer checked every wall and hole first.' },
  { key: 'ship', label: 'Step 4 · Deliver', title: 'Out for delivery', detail: 'Tracked from printer to your door.' },
]

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col px-6 py-8 short:py-5 sm:px-12">
        <Link to="/" aria-label="Seleste home">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12 short:py-6">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-ink/55">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-brand/35 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-indigo/35 blur-3xl" aria-hidden />
        <div className="relative mx-auto mt-4 w-[80%] max-w-md">
          <img src="/img/hero.png" alt="" className="w-full animate-float" />
          <div className="absolute right-[-12%] -bottom-12 text-ink">
            <HeroJourney steps={JOURNEY} />
          </div>
        </div>
        <div className="relative mt-16">
          <p className="text-3xl leading-tight font-bold">From STL to shipped part, all in one dashboard.</p>
          <ul className="mt-6 space-y-2.5 text-white/70">
            {['Instant quotes across 7 materials', 'Engineer review before anything prints', 'Live order tracking with a full timeline'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check className="size-4 text-mint" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/** Only allow same-origin relative redirects. */
// eslint-disable-next-line react-refresh/only-export-components
export function safeNext(next: string | null, fallback = '/app'): string {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : fallback
}
