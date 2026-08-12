import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'

const statements = [
  {
    label: 'Vision',
    body: 'To supply quality petroleum products and services through personalised and efficient service.',
  },
  {
    label: 'Mission',
    body: 'To be a leading provider of affordable and reliable energy solutions for the region.',
  },
]

export function VisionMission() {
  return (
    <Section className="bg-steel-50">
      <Container className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading title="Vision & mission" />

        <dl className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          {statements.map((item, index) => (
            <div
              key={item.label}
              className={
                index > 0
                  ? 'flex flex-col gap-3 border-t border-steel-200 pt-8 sm:pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16'
                  : 'flex flex-col gap-3'
              }
            >
              <dt className="eyebrow text-volt-700">{item.label}</dt>
              <dd className="headline-wide text-2xl leading-snug text-brand-900 sm:text-3xl">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}
