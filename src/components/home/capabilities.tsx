import { TbGasStation, TbShieldCheck, TbTruckDelivery } from 'react-icons/tb'
import type { IconType } from 'react-icons'

import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

const pillars: ReadonlyArray<{
  icon: IconType
  title: string
  body: string
}> = [
  {
    icon: TbGasStation,
    title: 'Fuel supply & distribution',
    body: 'Ensuring a reliable supply chain for selling and distributing fuel (petrol, diesel, etc.) to various markets, including retailers, industries, and consumers.',
  },
  {
    icon: TbTruckDelivery,
    title: 'Logistics & transportation',
    body: 'Managing the safe and efficient transportation of petroleum products using trucks, tankers, and other specialised vehicles.',
  },
  {
    icon: TbShieldCheck,
    title: 'Safety & environmental compliance',
    body: 'Prioritising safety standards and adhering to environmental regulations to minimise risks and ensure sustainable operations in the transportation and handling of petroleum products.',
  },
]

export function Capabilities() {
  return (
    <Section>
      <Container className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading title="Our core services" />

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          {pillars.map(({ icon: Icon, title, body }, index) => (
            <div
              key={title}
              className={cn(
                'flex flex-col gap-4',
                index > 0 &&
                  'border-t border-steel-200 pt-8 sm:pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12',
              )}
            >
              <Icon aria-hidden className="size-7 text-brand-700" />
              <h3 className="subhead text-xl leading-snug text-brand-900">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-steel-600">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
