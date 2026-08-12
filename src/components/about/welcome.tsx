import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'

export function Welcome() {
  return (
    <Section>
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
          <SectionHeading title="Welcome to our company" />
          <p className="text-base leading-relaxed text-steel-600">
            At Prize Energy, we are committed to being a leading provider of
            high-quality fuel products and reliable transportation services
            across Kenya. With a growing network of service stations and an
            advanced logistics fleet, we ensure timely fuel deliveries to meet
            the needs of individuals, businesses, and industries.
          </p>
          <p className="text-base leading-relaxed text-steel-600">
            Our focus on safety, efficiency, and customer satisfaction has
            earned us a reputation for excellence. We strive to drive progress
            by powering communities and businesses with dependable energy
            solutions — fuelling the future, one delivery at a time.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg lg:col-span-7">
          <img
            src="/images/industrial-operations.jpg"
            alt="Petroleum storage tanks and process equipment"
            className="aspect-4/3 w-full object-cover sm:aspect-video"
            loading="lazy"
          />
        </div>
      </Container>
    </Section>
  )
}
