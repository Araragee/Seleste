import { QuoteBuilder } from '@/components/app/quote/QuoteBuilder'
import { PageIntro } from '@/components/marketing/PageIntro'

export default function QuotePage() {
  return (
    <>
      <PageIntro
        eyebrow="Instant quote"
        lines={[{ text: 'Price your part' }, { text: 'in seconds.', accent: true }]}
        lead="Your model is analyzed locally in your browser. Nothing is uploaded until you place an order."
      />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <QuoteBuilder />
      </div>
    </>
  )
}
