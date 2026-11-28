import { Faq } from '@/components/marketing/Faq'
import { PageIntro } from '@/components/marketing/PageIntro'
import { PricingSection } from '@/components/marketing/PricingSection'
import { CtaBanner } from '@/components/marketing/sections'

export default function PricingPage() {
  return (
    <>
      <PageIntro
        align="center"
        eyebrow="Pricing"
        lines={[{ text: 'Pay per part.' }, { text: 'Save with a plan.', accent: true }]}
        lead="Quoting is always free. Plans add discounts, a faster queue and free shipping for teams that print every week."
      />
      <PricingSection intro={false} />
      <Faq />
      <CtaBanner />
    </>
  )
}
