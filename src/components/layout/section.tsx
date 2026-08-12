import { cn } from '@/lib/utils'

/**
 * Every band on the site uses one vertical rhythm: py-6 on mobile, py-10 from
 * sm up. Routing all sections through here keeps that rule impossible to break.
 */
export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<'section'>) {
  return (
    <section className={cn('py-6 sm:py-10', className)} {...props}>
      {children}
    </section>
  )
}

export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    >
      {children}
    </div>
  )
}
