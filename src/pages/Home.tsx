import { useEffect } from 'react'
import { Sprout, DollarSign, Warehouse, ListChecks, Wheat, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useGreeting } from '@/hooks/useGreeting'
import { useSeasonStore } from '@/stores/seasonStore'
import { useActivityStore } from '@/stores/activityStore'
import { useFinanceStore } from '@/stores/financeStore'
import { StatCard } from '@/components/StatCard'
import { QuickActionCard } from '@/components/QuickActionCard'
import { SectionTitle } from '@/components/SectionTitle'
import { TimelineItem } from '@/components/TimelineItem'
import { Badge } from '@/components/ui/badge'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { EmptyState } from '@/components/EmptyState'
import { Card, CardContent } from '@/components/ui/card'

const statusBadge: Record<string, 'primary' | 'info' | 'success' | 'neutral'> = {
  active: 'primary',
  upcoming: 'info',
  completed: 'success',
  cancelled: 'neutral',
}

export function Home() {
  const navigate = useNavigate()
  const greeting = useGreeting()
  const seasons = useSeasonStore((s) => s.seasons)
  const activities = useActivityStore((s) => s.activities)
  const transactions = useFinanceStore((s) => s.transactions)
  const loading = useSeasonStore((s) => s.loading)

  useEffect(() => {
    useSeasonStore.getState().fetchSeasons()
    useActivityStore.getState().fetchActivities()
    useFinanceStore.getState().fetchTransactions()
  }, [])

  const activeSeason = seasons.find((s) => s.status === 'active')
  const todayActivities = activities.filter(
    (a) => a.date === new Date().toISOString().slice(0, 10),
  )
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0)
  const activeSeasons = seasons.filter((s) => s.status === 'active').length
  const totalHarvested = 200

  const quickActions = [
    { icon: Sprout, label: 'New Season', description: 'Start planting', path: '/season' },
    { icon: ListChecks, label: 'Log Activity', description: 'Daily task', path: '/activity' },
    { icon: DollarSign, label: 'Add Expense', description: 'Record cost', path: '/finance' },
    { icon: Wheat, label: 'Record Harvest', description: 'Log yield', path: '/harvest' },
  ]

  return (
    <div>
      <div className="px-4 pt-5 pb-1">
        <p className="text-sm text-muted-foreground">{greeting}</p>
        <h1 className="text-xl font-bold text-foreground mt-0.5">Welcome to KebunKu</h1>
      </div>

      {activeSeason && (
        <div className="px-4 pt-3">
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Current Season</p>
                  <p className="font-semibold text-foreground mt-0.5">{activeSeason.name}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {activeSeason.commodity} · {activeSeason.landArea} ha
                  </p>
                </div>
                <Sprout className="size-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {loading ? (
        <div className="px-4 pt-4">
          <LoadingSkeleton variant="stat" count={3} />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 pt-4">
          <StatCard
            icon={Warehouse}
            label="Active Seasons"
            value={String(activeSeasons)}
            iconBgColor="green"
          />
          <StatCard
            icon={DollarSign}
            label="Income"
            value={`Rp${(totalIncome / 1000).toFixed(0)}k`}
            iconBgColor="emerald"
          />
          <StatCard
            icon={DollarSign}
            label="Expenses"
            value={`Rp${(totalExpense / 1000).toFixed(0)}k`}
            iconBgColor="amber"
          />
          <StatCard
            icon={Wheat}
            label="Harvested"
            value={`${totalHarvested} kg`}
            iconBgColor="blue"
          />
        </div>
      )}

      <SectionTitle>Quick Actions</SectionTitle>
      <div className="grid grid-cols-4 gap-3 px-4">
        {quickActions.map((action) => (
          <QuickActionCard
            key={action.label}
            icon={action.icon}
            label={action.label}
            description={action.description}
            onClick={() => navigate(action.path)}
          />
        ))}
      </div>

      <SectionTitle
        action={
          <button type="button" onClick={() => navigate('/activity')} className="cursor-pointer">
            View all
          </button>
        }
      >
        Today's Activities
      </SectionTitle>
      <div className="px-4">
        {todayActivities.length === 0 ? (
          <EmptyState
            icon={ListChecks}
            title="No activities today"
            description="Plan your first task for today."
            action={
              <button
                type="button"
                onClick={() => navigate('/activity')}
                className="inline-flex items-center gap-1 text-sm font-medium text-green-600"
              >
                <Plus className="size-4" />
                Add Activity
              </button>
            }
          />
        ) : (
          <div className="space-y-1">
            {todayActivities.map((a) => (
              <Card key={a.id}>
                <CardContent className="flex items-center gap-3 p-3">
                  <div
                    className={`size-2.5 shrink-0 rounded-full ${
                      a.status === 'completed'
                        ? 'bg-green-500'
                        : a.status === 'in_progress'
                          ? 'bg-orange-400'
                          : 'bg-gray-300'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{a.title}</p>
                    {a.description && (
                      <p className="text-xs text-muted-foreground truncate">{a.description}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <SectionTitle>Recent Seasons</SectionTitle>
      <div className="px-4 pb-4">
        {seasons.length === 0 ? (
          <EmptyState
            icon={Sprout}
            title="No seasons yet"
            description="Start your first planting season."
            action={
              <button
                type="button"
                onClick={() => navigate('/season')}
                className="inline-flex items-center gap-1 text-sm font-medium text-green-600"
              >
                <Plus className="size-4" />
                Add Season
              </button>
            }
          />
        ) : (
          seasons.slice(0, 3).map((s, i) => (
            <TimelineItem
              key={s.id}
              date={`${s.plantingDate} - ${s.estimatedHarvest}`}
              title={s.name}
              description={`${s.commodity} · ${s.landArea} ha`}
              status={
                <Badge variant={statusBadge[s.status] ?? 'neutral'}>{s.status}</Badge>
              }
              isLast={i === Math.min(seasons.length, 3) - 1}
            />
          ))
        )}
      </div>
    </div>
  )
}
