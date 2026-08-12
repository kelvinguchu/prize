import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'

export function Experts() {
  return (
    <Section>
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
          <SectionHeading title="Supply & transportation experts" />

          <p className="text-base leading-relaxed text-steel-600">
            We specialise in the reliable supply and safe transportation of
            high-quality fuel products across Kenya. With an extensive network
            of service stations and a modern fleet, we ensure consistent,
            on-time fuel delivery to retail, commercial, and industrial clients.
          </p>
          <p className="text-base leading-relaxed text-steel-600">
            Our commitment to efficiency, safety, and customer satisfaction sets
            us apart in the petroleum industry. Whether you need wholesale fuel
            supply or logistics services, Prize Energy is your trusted partner
            for energy solutions — fuelling progress safely and efficiently.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg lg:col-span-7">
          <img
            src="/images/prize-lorry.jpg"
            alt="Discharge valves and hoses on a Prize Energy tanker"
            className="aspect-4/3 w-full object-cover sm:aspect-video"
            loading="lazy"
          />
        </div>
      </Container>
    </Section>
  )
}
