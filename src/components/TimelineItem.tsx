import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TimelineItemProps {
  date: string
  title: string
  description?: string
  status?: ReactNode
  icon?: ReactNode
  isLast?: boolean
  className?: string
}

export function TimelineItem({
  date,
  title,
  description,
  status,
  icon,
  isLast,
  className,
}: TimelineItemProps) {
  return (
    <div className={cn('relative flex gap-3 pb-5', className)}>
      <div className="flex flex-col items-center">
        {icon ? (
          <div className="flex size-7 items-center justify-center rounded-full bg-green-100 text-green-700">
            {icon}
          </div>
        ) : (
          <div className="size-2.5 rounded-full border-2 border-green-500 bg-white" />
        )}
        {!isLast && <div className="mt-1 w-px flex-1 bg-border" />}
      </div>
      <div className="flex-1 pb-1 min-w-0">
        <div className="mb-0.5 flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">{date}</span>
          {status && <div className="shrink-0">{status}</div>}
        </div>
        <p className="text-sm font-medium text-foreground truncate">{title}</p>
        {description && (
          <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">{description}</p>
        )}
      </div>
    </div>
  )
}
