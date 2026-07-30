import { useState } from 'react'
import { User, Bell, Database, Info, ChevronRight, LogOut } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent } from '@/components/ui/card'

interface SettingRowProps {
  icon: typeof User
  label: string
  description?: string
  onClick?: () => void
}

function SettingRow({ icon: Icon, label, description, onClick }: SettingRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/50"
    >
      <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <ChevronRight className="size-4 text-muted-foreground shrink-0" />
    </button>
  )
}

export function SettingsPage() {
  const [version] = useState('1.0.0')

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile', description: 'Farmer name, farm details' },
        { icon: Bell, label: 'Notifications', description: 'Reminders & alerts' },
      ],
    },
    {
      title: 'Data',
      items: [
        { icon: Database, label: 'Export Data', description: 'Backup your farm data' },
        { icon: Database, label: 'Import Data', description: 'Restore from backup' },
      ],
    },
    {
      title: 'About',
      items: [
        { icon: Info, label: 'App Version', description: `v${version}` },
      ],
    },
  ]

  return (
    <div>
      <PageHeader title="Settings" />

      {sections.map((section) => (
        <div key={section.title} className="px-4 pt-4">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-1">
            {section.title}
          </p>
          <Card className="overflow-hidden">
            <CardContent className="p-0 divide-y divide-border">
              {section.items.map((item) => (
                <SettingRow key={item.label} {...item} />
              ))}
            </CardContent>
          </Card>
        </div>
      ))}

      <div className="px-4 pt-6 pb-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white p-3.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut className="size-4" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
