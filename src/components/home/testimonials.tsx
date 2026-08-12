import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'

/*
 * Quoted speech, reproduced exactly as recorded in content/home.md — including
 * the "Prize Petroleum" name the speakers used. The rest of the site carries
 * the Prize Energy wordmark, but a quotation is not ours to rewrite.
 */
const testimonials = [
  {
    lead: 'A trusted partner!',
    quote:
      'We’ve relied on Prize Petroleum for years for both supply and fuel transportation. They always exceed expectations with their safety standards and commitment to service.',
    name: 'Maxi Milli',
    role: 'CEO, Max Mobilcom',
  },
  {
    lead: 'Unmatched professionalism and safety!',
    quote:
      'Working with Prize Petroleum has been a seamless experience. Their attention to detail, especially regarding safety protocols, gives us peace of mind. We know our fuel supply is in good hands.',
    name: 'Abby M.',
    role: 'CEO, MAF256 Technologies',
  },
]

export function Testimonials() {
  return (
    <Section>
      <Container className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading title="What others say" />

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          {testimonials.map((item, index) => (
            <figure
              key={item.name}
              className={
                index > 0
                  ? 'flex flex-col gap-4 border-t border-steel-200 pt-8 sm:pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16'
                  : 'flex flex-col gap-4'
              }
            >
              <p className="subhead text-xl leading-snug text-brand-700 sm:text-2xl">
                “{item.lead}”
              </p>
              <blockquote className="text-base leading-relaxed text-steel-600">
                {item.quote}
              </blockquote>
              <figcaption className="mt-auto flex flex-col gap-1">
                <span className="text-sm font-medium text-brand-900">
                  {item.name}
                </span>
                <span className="code-label text-xs text-steel-500">
                  {item.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  )
}
