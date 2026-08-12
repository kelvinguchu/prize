import { cn } from '@/lib/utils'

export function SectionHeading({
  title,
  tone = 'light',
  className,
}: {
  readonly title: string
  readonly tone?: 'light' | 'dark'
  readonly className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <span aria-hidden className="h-0.5 w-8 bg-volt-500" />
      <h2
        className={cn(
          'subhead text-2xl leading-[1.12] sm:text-3xl',
          tone === 'dark' ? 'text-white' : 'text-brand-900',
        )}
      >
        {title}
      </h2>
    </div>
  )
}
