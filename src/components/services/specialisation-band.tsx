import { Container, Section } from '@/components/layout/section'
import { GradeBar } from '@/components/shared/grade-bar'
import { SectionHeading } from '@/components/shared/section-heading'

export function SpecialisationBand() {
  return (
    <Section className="bg-brand-950">
      <Container className="flex flex-col gap-6 sm:gap-8">
        <SectionHeading tone="dark" title="Our specialisation" />
        <GradeBar />
      </Container>
    </Section>
  )
}
