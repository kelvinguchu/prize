import { TbChartBar, TbSettingsBolt, TbUserCog } from 'react-icons/tb'
import type { IconType } from 'react-icons'

import { Container, Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

const roles: ReadonlyArray<{
  icon: IconType
  title: string
  body: string
  reports?: ReadonlyArray<string>
}> = [
  {
    icon: TbUserCog,
    title: 'Chief Operating Officer',
    body: 'With an extensive background in operations management, our COO leads our day-to-day operations. Her focus is on improving efficiency, ensuring safety, and optimising our supply chain to meet customer needs.',
  },
  {
    icon: TbChartBar,
    title: 'Head of Sales & Marketing',
    body: 'Our Sales Manager leads our sales and marketing strategies, working closely with clients to understand their needs and offer tailored fuel solutions. She brings a wealth of experience in customer relationship management and brand development.',
  },
  {
    icon: TbSettingsBolt,
    title: 'Technical & Operations Team',
    body: 'The backbone of Prize Energy, our technical and operations team ensures that every drop of fuel we deliver meets the highest quality standards. They manage our fuelling stations, oversee bulk fuel distribution, and maintain safety protocols to ensure smooth operations.',
    reports: ['Head of Operations', 'Fuel Station Supervisors'],
  },
]

export function Team() {
  return (
    <Section>
      <Container className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading title="Meet the team" />

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          {roles.map(({ icon: Icon, title, body, reports }, index) => (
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
              {reports ? (
                <ul className="mt-auto flex flex-col gap-2">
                  {reports.map((report) => (
                    <li
                      key={report}
                      className="code-label flex items-center gap-2 text-xs text-steel-500"
                    >
                      <span
                        aria-hidden
                        className="size-1.5 shrink-0 bg-volt-500"
                      />
                      {report}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <img
            src="/images/team-operations.jpg"
            alt="The Prize Energy operations team"
            className="aspect-video w-full rounded-lg object-cover"
            loading="lazy"
          />
          <img
            src="/images/team-sales-marketing.jpg"
            alt="The Prize Energy sales and marketing team"
            className="aspect-video w-full rounded-lg object-cover"
            loading="lazy"
          />
        </div>
      </Container>
    </Section>
  )
}
