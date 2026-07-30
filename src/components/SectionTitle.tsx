import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SectionTitleProps {
  children: ReactNode
  action?: ReactNode
  className?: string
}

export function SectionTitle({ children, action, className }: SectionTitleProps) {
  return (
    <div className={cn('flex items-center justify-between px-4 py-3', className)}>
      <h2 className="text-sm font-semibold text-foreground">{children}</h2>
      {action && <div className="text-xs font-medium text-green-600">{action}</div>}
    </div>
  )
}
