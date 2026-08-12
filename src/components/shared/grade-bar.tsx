import { cn } from '@/lib/utils'
import { grades } from '@/data/site'

/**
 * The four grades set as display type rather than a caption strip. Hairlines
 * come from the 1px grid gap showing the container colour through.
 */
export function GradeBar({
  tone = 'dark',
  className,
}: {
  readonly tone?: 'dark' | 'light'
  readonly className?: string
}) {
  const dark = tone === 'dark'

  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-px lg:grid-cols-4',
        dark ? 'bg-white/15' : 'bg-steel-200',
        className,
      )}
    >
      {grades.map((grade) => (
        <div
          key={grade.code}
          className={cn(
            'flex flex-col gap-1 p-5 sm:p-6',
            dark ? 'bg-brand-950' : 'bg-white',
          )}
        >
          <dt
            className={cn(
              'headline text-4xl leading-none sm:text-5xl',
              dark ? 'text-white' : 'text-brand-700',
            )}
          >
            {grade.code}
          </dt>
          <dd
            className={cn('text-sm', dark ? 'text-white/60' : 'text-steel-500')}
          >
            {grade.name}
          </dd>
        </div>
      ))}
    </dl>
  )
}
