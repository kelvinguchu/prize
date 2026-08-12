import { Link } from '@tanstack/react-router'
import { TbMail, TbMapPin } from 'react-icons/tb'

import { Container, Section } from '@/components/layout/section'
import { navigation, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white/70">
      <Section>
        <Container className="flex flex-col gap-8 sm:gap-10">
          <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-4">
              <img
                src="/logos/logo-white.png"
                alt={site.name}
                width={180}
                height={56}
                className="h-9 w-auto self-start"
              />
              <p className="max-w-xs text-sm leading-relaxed">{site.tagline}</p>
              <p className="text-sm leading-relaxed">
                We are licensed to import, export, and wholesale petroleum
                products.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-col gap-3">
              <p className="eyebrow text-volt-400">Pages</p>
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <p className="eyebrow text-volt-400">Nairobi office</p>
              <address className="flex flex-col gap-1 text-sm not-italic">
                <span className="flex items-start gap-2">
                  <TbMapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                  <span>
                    {site.legalName}
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.box}
                    <br />
                    {site.address.country}
                  </span>
                </span>
              </address>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm transition-colors hover:text-white"
              >
                <TbMail aria-hidden className="size-4 shrink-0" />
                {site.email}
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <p className="eyebrow text-volt-400">Business hours</p>
              <dl className="flex flex-col gap-2 text-sm">
                {site.hours.map((entry) => (
                  <div key={entry.days} className="flex flex-col">
                    <dt className="text-white/90">{entry.days}</dt>
                    <dd className="code-label text-xs text-white/60">
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm">
                For inquiries outside business hours, please use our emergency
                service.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="text-xs">
              © {new Date().getFullYear()} {site.name} — Fuel Supply &
              Transportation Services
            </p>
          </div>
        </Container>
      </Section>
    </footer>
  )
}
