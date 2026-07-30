import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuickActionCardProps {
  icon: LucideIcon
  label: string
  description?: string
  onClick?: () => void
  className?: string
}

export function QuickActionCard({
  icon: Icon,
  label,
  description,
  onClick,
  className,
}: QuickActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-1.5 rounded-xl border bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md hover:border-green-200 active:scale-[0.97]',
        className,
      )}
    >
      <div className="flex size-11 items-center justify-center rounded-xl bg-green-50">
        <Icon className="size-5 text-green-600" />
      </div>
      <span className="text-xs font-medium text-foreground text-center leading-tight">{label}</span>
      {description && (
        <span className="text-[10px] text-muted-foreground text-center">{description}</span>
      )}
    </button>
  )
}
