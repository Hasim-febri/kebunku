import type { ReactNode } from 'react'
import { BottomNavigation } from '@/components/BottomNavigation'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="mx-auto min-h-dvh max-w-lg bg-[#f5f5f0]">
      <main className="pb-20">{children}</main>
      <BottomNavigation />
    </div>
  )
}
