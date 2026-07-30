import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        type="date"
        className={cn(
          'flex h-10 w-full rounded-lg border border-input bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow duration-200',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
DatePicker.displayName = 'DatePicker'

export { DatePicker }
