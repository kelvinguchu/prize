import { Container, Section } from '@/components/layout/section'
import { serviceGroups } from '@/data/services'
import { cn } from '@/lib/utils'

export function ServiceGroups() {
  return (
    <Section>
      <Container className="flex flex-col gap-10 sm:gap-14">
        {serviceGroups.map(({ id, icon: Icon, title, items }, index) => (
          <article
            key={id}
            id={id}
            className={cn(
              'grid scroll-mt-24 gap-6 lg:grid-cols-12 lg:gap-16',
              index > 0 && 'border-t border-steel-200 pt-10 sm:pt-14',
            )}
          >
            <div className="flex flex-col gap-4 lg:col-span-4">
              <Icon aria-hidden className="size-7 text-brand-700" />
              <h2 className="subhead text-2xl leading-[1.12] text-brand-900 sm:text-3xl">
                {title}
              </h2>
            </div>

            <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:gap-8">
              {items.map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                  <dt className="subhead text-base leading-snug text-brand-900">
                    {item.title}
                  </dt>
                  <dd className="text-sm leading-relaxed text-steel-600">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </Container>
    </Section>
  )
}
