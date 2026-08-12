import { createFileRoute } from '@tanstack/react-router'

import { Container, Section } from '@/components/layout/section'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { ContactDetails } from '@/components/contact/contact-details'
import { ContactForm } from '@/components/contact/contact-form'
import { Faq } from '@/components/contact/faq'

export const Route = createFileRoute('/contact')({
  component: Contact,
  head: () => ({
    meta: [
      { title: 'Contact Us — Prize Energy' },
      {
        name: 'description',
        content:
          'Reach the Prize Energy Nairobi office, or the 24/7 emergency fuelling desk.',
      },
    ],
  }),
})

function Contact() {
  return (
    <>
      <PageHero title="Contact us" image="/images/fuel-tanker.jpg" />
      <ContactDetails />
      <Section className="bg-steel-50">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <SectionHeading title="Send us a message" />
            <ContactForm />
          </div>
          <Faq />
        </Container>
      </Section>
    </>
  )
}
