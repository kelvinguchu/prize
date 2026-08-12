import { createFileRoute } from '@tanstack/react-router'

import { PageHero } from '@/components/shared/page-hero'
import { ServiceIndex } from '@/components/services/service-index'
import { ServiceGroups } from '@/components/services/service-groups'
import { SpecialisationBand } from '@/components/services/specialisation-band'
import { CtaBand } from '@/components/shared/cta-band'

export const Route = createFileRoute('/services')({
  component: Services,
  head: () => ({
    meta: [
      { title: 'Services — Prize Energy' },
      {
        name: 'description',
        content:
          'Mobile fuelling, bulk supply and distribution, oils and lubricants, storage, LPG, and station services for customers across Kenya.',
      },
    ],
  }),
})

function Services() {
  return (
    <>
      <PageHero
        title="Our services"
        image="/images/fuel-transport-sunset.jpg"
      />
      <ServiceIndex />
      <ServiceGroups />
      <SpecialisationBand />
      <CtaBand />
    </>
  )
}
