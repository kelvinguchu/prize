import { createFileRoute } from '@tanstack/react-router'

import { Hero } from '@/components/home/hero'
import { Capabilities } from '@/components/home/capabilities'
import { Network } from '@/components/home/network'
import { GradesSection } from '@/components/home/grades-section'
import { Experts } from '@/components/home/experts'
import { VisionMission } from '@/components/shared/vision-mission'
import { Testimonials } from '@/components/home/testimonials'
import { CtaBand } from '@/components/shared/cta-band'

export const Route = createFileRoute('/')({
  component: Home,
  head: () => ({
    meta: [{ title: 'Prize Energy — Fuel supply & transportation in Kenya' }],
  }),
})

function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Network />
      <GradesSection />
      <Experts />
      <VisionMission />
      <Testimonials />
      <CtaBand />
    </>
  )
}
