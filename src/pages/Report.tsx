import { BarChart3 } from 'lucide-react'
import { useSeasonStore } from '@/stores/seasonStore'
import { useFinanceStore } from '@/stores/financeStore'
import { useSaleSummary } from '@/hooks/useSale'
import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent, CardTitle } from '@/components/ui/card'

export function Report() {
  const seasons = useSeasonStore((s) => s.seasons)
  const transactions = useFinanceStore((s) => s.transactions)
  const { totalRevenue } = useSaleSummary()

  const activeSeasons = seasons.filter((s) => s.status === 'active').length
  const completedSeasons = seasons.filter((s) => s.status === 'completed').length
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)

  const metrics = [
    { label: 'Active Seasons', value: String(activeSeasons), color: 'text-green-600' },
    { label: 'Completed Seasons', value: String(completedSeasons), color: 'text-blue-600' },
    { label: 'Total Income', value: `Rp${(totalIncome / 1000).toFixed(0)}k`, color: 'text-emerald-600' },
    { label: 'Total Expenses', value: `Rp${(totalExpense / 1000).toFixed(0)}k`, color: 'text-red-600' },
    { label: 'Revenue from Sales', value: `Rp${(totalRevenue / 1000).toFixed(0)}k`, color: 'text-green-600' },
    { label: 'Profit', value: `Rp${((totalIncome - totalExpense) / 1000).toFixed(0)}k`, color: totalIncome - totalExpense >= 0 ? 'text-green-600' : 'text-red-600' },
  ]

  return (
    <div>
      <PageHeader title="Report" subtitle="Farm overview" />

      <div className="px-4 pb-4">
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-green-100">
                <BarChart3 className="size-5 text-green-600" />
              </div>
              <div>
                <CardTitle>Farm Summary</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  As of {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-lg bg-muted p-3">
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className={`text-base font-bold mt-0.5 ${m.color}`}>{m.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
