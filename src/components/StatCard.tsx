import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string
  trend?: { value: string; positive: boolean }
  iconBgColor?: string
  iconColor?: string
  className?: string
}

const bgMap: Record<string, string> = {
  green: 'bg-green-100 text-green-700',
  amber: 'bg-amber-100 text-amber-700',
  blue: 'bg-blue-100 text-blue-700',
  red: 'bg-red-100 text-red-700',
  purple: 'bg-purple-100 text-purple-700',
  emerald: 'bg-emerald-100 text-emerald-700',
}

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  iconBgColor = 'green',
  className,
}: StatCardProps) {
  const iconStyle = bgMap[iconBgColor] ?? bgMap.green

  return (
    <div className={cn('rounded-xl border bg-white p-4 shadow-sm', className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
          {trend && (
            <p
              className={cn(
                'text-xs font-medium',
                trend.positive ? 'text-green-600' : 'text-red-500',
              )}
            >
              {trend.positive ? '▲' : '▼'} {trend.value}
            </p>
          )}
        </div>
        <div className={cn('flex size-10 items-center justify-center rounded-lg', iconStyle)}>
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  )
}
