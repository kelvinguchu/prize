import { Container, Section } from '@/components/layout/section'

export function PageHero({
  title,
  image,
}: {
  readonly title: string
  readonly image: string
}) {
  return (
    <Section className="relative isolate overflow-hidden bg-brand-950">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-brand-950 via-brand-950/70 to-brand-950/25"
      />
      <Container className="flex min-h-56 flex-col justify-end sm:min-h-72">
        <h1 className="headline text-4xl leading-[1.05] text-white sm:text-5xl">
          {title}
        </h1>
      </Container>
    </Section>
  )
}
