import { Container, Section } from '@/components/layout/section'
import { serviceGroups } from '@/data/services'

export function ServiceIndex() {
  return (
    <Section className="border-b border-steel-200 bg-steel-50">
      <Container className="flex flex-col gap-5 sm:gap-6">
        <p className="eyebrow text-steel-500">On this page</p>
        <ul className="grid gap-px bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((group) => (
            <li key={group.id} className="bg-steel-50">
              <a
                href={`#${group.id}`}
                className="flex h-full items-center gap-3 bg-steel-50 p-4 font-mono text-xs font-medium tracking-[0.12em] text-steel-600 uppercase transition-colors hover:bg-white hover:text-brand-700"
              >
                <span aria-hidden className="size-1.5 shrink-0 bg-volt-500" />
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
