import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { TbMenu2 } from 'react-icons/tb'

import { buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Container } from '@/components/layout/section'
import { navigation, site } from '@/data/site'
import { cn } from '@/lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  /*
   * Every page opens on a dark hero, so the bar starts in the same indigo and
   * reads as part of it — rather than a white strip laid across the image, or a
   * transparent one whose nav has to survive whatever the photograph is doing.
   * Once the page scrolls onto light content it resolves to white.
   */
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header
      data-at-top={atTop}
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        atTop
          ? 'border-transparent bg-brand-950'
          : 'border-steel-200 bg-white/90 backdrop-blur-md',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" aria-label={`${site.name} home`}>
          <img
            src={atTop ? '/logos/logo-white.png' : '/logos/logo.png'}
            alt={site.name}
            width={160}
            height={50}
            className="h-8 w-auto"
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center self-stretch lg:flex"
        >
          {navigation.map((item) => {
            const active = pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex h-full items-center px-4 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors',
                  atTop
                    ? 'text-white/70 hover:text-white'
                    : 'text-steel-500 hover:text-brand-700',
                  active && (atTop ? 'text-white' : 'text-brand-700'),
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-x-4 bottom-0 h-0.5',
                      atTop ? 'bg-white' : 'bg-brand-700',
                    )}
                  />
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'hidden h-10 bg-volt-500 px-4 text-sm text-volt-950 hover:bg-volt-400 sm:inline-flex',
            )}
          >
            Contact us
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open menu"
                  className={cn(
                    'flex size-10 items-center justify-center rounded-lg border transition-colors lg:hidden',
                    atTop
                      ? 'border-white/25 text-white hover:bg-white/10'
                      : 'border-steel-200 text-brand-900 hover:bg-steel-50',
                  )}
                />
              }
            >
              <TbMenu2 aria-hidden className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="gap-0">
              <SheetHeader className="border-b border-steel-200">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                {/* self-start: SheetHeader is a flex column, so without it the
                    logo is stretched to full width by align-items: stretch. */}
                <img
                  src="/logos/logo.png"
                  alt={site.name}
                  width={160}
                  height={50}
                  className="h-8 w-auto self-start"
                />
              </SheetHeader>

              <nav aria-label="Mobile" className="flex flex-col p-4">
                {navigation.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    className={cn(
                      'flex h-12 items-center gap-3 border-b border-steel-200 font-mono text-xs font-medium tracking-[0.14em] uppercase',
                      pathname === item.to
                        ? 'text-brand-700'
                        : 'text-steel-500',
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'size-1.5 shrink-0',
                        pathname === item.to ? 'bg-volt-500' : 'bg-steel-300',
                      )}
                    />
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto border-t border-steel-200 p-4">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-11 w-full bg-volt-500 text-sm text-volt-950 hover:bg-volt-400',
                  )}
                >
                  Contact us
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
