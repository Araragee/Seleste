import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Eyebrow } from '@/components/ui/misc'
import { cn } from '@/lib/cn'

/** Soft glows + dot grid shared by the landing hero and every page intro. */
export function Backdrop({ className, ...rest }: { className?: string; 'data-hero'?: string }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden {...rest}>
      <div className="absolute -top-32 right-[-10%] size-[640px] rounded-full bg-peach/45 blur-[120px]" />
      <div className="absolute top-1/3 -left-40 size-[480px] rounded-full bg-lilac blur-[110px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(20_27_34/0.07)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
    </div>
  )
}

export interface HeadingLine {
  text: string
  accent?: boolean
}

/** Heading split into masked words so they can rise in one by one. */
export function SplitHeading({ lines, className, as: Tag = 'h1' }: { lines: HeadingLine[]; className?: string; as?: 'h1' | 'h2' }) {
  return (
    <Tag className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.08em]">
          {line.text.split(' ').map((w, wi, arr) => (
            <span key={wi} data-word className={cn('inline-block', line.accent && 'text-sunset', wi < arr.length - 1 && 'mr-[0.22em]')}>
              {w}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}

/** Opening block for every marketing page, so they all start like the landing hero. */
export function PageIntro({
  eyebrow,
  lines,
  lead,
  children,
  align = 'left',
}: {
  eyebrow: string
  lines: HeadingLine[]
  lead?: ReactNode
  children?: ReactNode
  align?: 'left' | 'center'
}) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('[data-intro="tag"]', { y: 14, opacity: 0, duration: 0.45 })
          .from('[data-word]', { yPercent: 110, duration: 0.75, stagger: 0.045, ease: 'power4.out' }, '-=0.2')
          .from('[data-intro="rest"]', { y: 14, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.45')
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className="relative -mt-[88px] overflow-hidden pt-[88px] short:-mt-[68px] short:pt-[68px]">
      <Backdrop className="[mask-image:linear-gradient(to_bottom,black_55%,transparent)]" />
      <div className={cn('relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 md:pt-20 md:pb-20 lg:px-8', align === 'center' && 'text-center')}>
        <div data-intro="tag">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <SplitHeading
          lines={lines}
          className={cn('mt-6 text-[2.6rem] leading-[1.02] font-black tracking-[-0.035em] sm:text-6xl lg:text-7xl', align === 'center' && 'mx-auto')}
        />
        {lead && (
          <p data-intro="rest" className={cn('mt-6 max-w-2xl text-lg leading-relaxed text-ink/60 sm:text-xl', align === 'center' && 'mx-auto')}>
            {lead}
          </p>
        )}
        {children && <div data-intro="rest">{children}</div>}
      </div>
    </section>
  )
}
