import { TbClock24, TbClockHour4, TbMail, TbMapPin } from 'react-icons/tb'

import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'
import { site } from '@/data/site'

const column =
  'flex flex-col gap-4 border-t border-steel-200 pt-8 sm:pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12'

export function ContactDetails() {
  return (
    <Section>
      <Container className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading title="In case you need help" />

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          <div className="flex flex-col gap-4">
            <TbMapPin aria-hidden className="size-7 text-brand-700" />
            <h3 className="subhead text-xl leading-snug text-brand-900">
              Nairobi office
            </h3>
            <address className="text-sm leading-relaxed text-steel-600 not-italic">
              {site.legalName}
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.box}
              <br />
              {site.address.country}
            </address>
            <a
              href={`mailto:${site.email}`}
              className="mt-auto flex items-center gap-2 text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
            >
              <TbMail aria-hidden className="size-4" />
              {site.email}
            </a>
          </div>

          <div className={column}>
            <TbClock24 aria-hidden className="size-7 text-volt-700" />
            <h3 className="subhead text-xl leading-snug text-brand-900">
              Emergency fuelling service
            </h3>
            <p className="text-sm leading-relaxed text-steel-600">
              If you require emergency fuelling services, please contact our
              24/7 support team.
            </p>
            <a
              href={`mailto:${site.salesEmail}`}
              className="mt-auto flex items-center gap-2 text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
            >
              <TbMail aria-hidden className="size-4" />
              {site.salesEmail}
            </a>
          </div>

          <div className={column}>
            <TbClockHour4 aria-hidden className="size-7 text-brand-700" />
            <h3 className="subhead text-xl leading-snug text-brand-900">
              Business hours
            </h3>
            <dl className="flex flex-col gap-3">
              {site.hours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex items-baseline justify-between gap-3 border-b border-steel-200 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="text-sm text-steel-600">{entry.days}</dt>
                  <dd className="code-label shrink-0 text-xs text-brand-900">
                    {entry.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  )
}
