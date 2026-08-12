import { createFileRoute } from '@tanstack/react-router'

import { PageHero } from '@/components/shared/page-hero'
import { Welcome } from '@/components/about/welcome'
import { VisionMission } from '@/components/shared/vision-mission'
import { Specialisation } from '@/components/about/specialisation'
import { Team } from '@/components/about/team'
import { CtaBand } from '@/components/shared/cta-band'

export const Route = createFileRoute('/about')({
  component: About,
  head: () => ({
    meta: [
      { title: 'About Us — Prize Energy' },
      {
        name: 'description',
        content:
          'Prize Energy operates a network of service stations across Kenya and is licensed to import, export, and wholesale petroleum products.',
      },
    ],
  }),
})

function About() {
  return (
    <>
      <PageHero title="About us" image="/images/fuel-station.jpg" />
      <Welcome />
      <VisionMission />
      <Specialisation />
      <Team />
      <CtaBand />
    </>
  )
}
