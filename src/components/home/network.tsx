import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'

export function Network() {
  return (
    <Section className="bg-steel-50">
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="overflow-hidden rounded-lg lg:col-span-7">
          <img
            src="/images/service-station.jpg"
            alt="Fuel tankers on a Kenyan highway"
            className="aspect-4/3 w-full object-cover sm:aspect-video"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
          <SectionHeading title="Service stations" />

          <p className="text-base leading-relaxed text-steel-600">
            We operate a network of service stations across Kenya under the
            Prize Energy brand. Our service stations are strategically located
            to provide customers with convenient access to high-quality fuel and
            other petroleum products, ensuring reliable and efficient service
            wherever they are.
          </p>

          <p className="text-base leading-relaxed text-steel-600">
            At Prize Energy, we are committed to offering top-tier customer
            service, competitive pricing, and the best fuel options available to
            meet the energy needs of individuals, businesses, and industries
            nationwide.
          </p>

          <div className="flex flex-col gap-2 border-l-2 border-volt-500 pl-5">
            <p className="subhead text-lg leading-snug text-brand-900">
              Prize Shops
            </p>
            <p className="text-sm leading-relaxed text-steel-600">
              Our convenience stores are ideal for customers who need to pick up
              an item on the go while still accessing our core products.
              Customers also have access to free parking.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
