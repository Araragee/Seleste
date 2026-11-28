import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/marketing/PageIntro'
import { ButtonLink } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <PageIntro
      align="center"
      eyebrow="Error 404"
      lines={[{ text: "This page didn't" }, { text: 'print.', accent: true }]}
      lead="The page you're looking for doesn't exist or has moved."
    >
      <div className="mt-10 flex flex-wrap justify-center gap-3 pb-16">
        <ButtonLink to="/" size="lg">
          Back home
        </ButtonLink>
        <ButtonLink to="/quote" size="lg" variant="ghost">
          Get a quote <ArrowRight className="size-5" />
        </ButtonLink>
      </div>
    </PageIntro>
  )
}
