import { Link } from '@tanstack/react-router'

import { buttonVariants } from '@/components/ui/button'
import { Container, Section } from '@/components/layout/section'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

export function CtaBand() {
  return (
    <Section className="bg-brand-700">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div className="flex flex-col gap-4">
          <h2 className="flex flex-col text-white">
            <span className="headline text-3xl leading-[1.02] sm:text-5xl">
              Get in touch
            </span>
            <span className="headline-wide text-2xl leading-[1.1] text-white/70 sm:text-4xl">
              {site.address.line2}
            </span>
          </h2>

          <a
            href={`mailto:${site.email}`}
            className="w-fit text-sm text-white/80 underline decoration-volt-500 decoration-2 underline-offset-4 transition-colors hover:text-white"
          >
            {site.email}
          </a>
        </div>

        <Link
          to="/contact"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-11 shrink-0 bg-volt-500 px-6 text-sm text-volt-950 hover:bg-volt-400',
          )}
        >
          Contact us
        </Link>
      </Container>
    </Section>
  )
}
