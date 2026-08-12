import { Link } from '@tanstack/react-router'

import { buttonVariants } from '@/components/ui/button'
import { Container, Section } from '@/components/layout/section'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

const [promise, qualifier] = site.taglineParts

export function Hero() {
  return (
    <Section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-brand-950">
      <img
        src="/images/prize-lorry2.jpg"
        alt="A Prize Energy tanker on a Kenyan highway"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      {/*
        Weighted to the bottom, where the type sits. The upper part of the frame
        keeps the sky and the road ahead at close to full strength rather than
        flattening the whole photograph to make room for text.
      */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-brand-950 via-brand-950/65 to-brand-950/10"
      />

      <Container className="flex flex-col gap-6 sm:gap-8">
        <h1 className="flex max-w-4xl flex-col text-white">
          <span className="rise headline text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {promise}
          </span>
          <span
            style={{ animationDelay: '110ms' }}
            className="rise headline-wide text-3xl leading-[1.1] text-white/75 sm:text-5xl lg:text-6xl"
          >
            {qualifier}
          </span>
        </h1>

        <div
          style={{ animationDelay: '220ms' }}
          className="rise flex flex-wrap gap-3"
        >
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-11 bg-volt-500 px-5 text-sm text-volt-950 hover:bg-volt-400',
            )}
          >
            Contact us
          </Link>
          <Link
            to="/services"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'h-11 border-white/25 bg-white/15 px-5 text-sm text-white backdrop-blur-sm hover:bg-white/25 hover:text-white',
            )}
          >
            Our services
          </Link>
        </div>
      </Container>
    </Section>
  )
}
