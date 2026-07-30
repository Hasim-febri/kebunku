import { useLocation, useNavigate } from 'react-router-dom'
import { House, Sprout, ListChecks, Wallet, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  icon: typeof House
  label: string
  path: string
}

const items: NavItem[] = [
  { icon: House, label: 'Home', path: '/' },
  { icon: Sprout, label: 'Season', path: '/season' },
  { icon: ListChecks, label: 'Activity', path: '/activity' },
  { icon: Wallet, label: 'Finance', path: '/finance' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

export function BottomNavigation() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-white/95 backdrop-blur-sm safe-area-bottom">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2">
        {items.map((item) => {
          const active = location.pathname === item.path
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={cn(
                'flex flex-col items-center gap-0.5 py-2.5 px-3 transition-colors duration-200',
                active ? 'text-green-600' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <item.icon className="size-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
