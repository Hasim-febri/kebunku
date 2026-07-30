import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wallet, Plus, TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react'
import { useFinanceStore } from '@/stores/financeStore'
import { useFinanceSummary } from '@/hooks/useFinance'
import { PageHeader } from '@/components/PageHeader'
import { StatCard } from '@/components/StatCard'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { SectionTitle } from '@/components/SectionTitle'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function Finance() {
  const navigate = useNavigate()
  const { transactions, loading } = useFinanceStore()
  const { totalIncome, totalExpense, balance } = useFinanceSummary()

  useEffect(() => {
    useFinanceStore.getState().fetchTransactions()
  }, [])

  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  const formatMoney = (amount: number) =>
    `Rp${amount.toLocaleString('id-ID')}`

  return (
    <div>
      <PageHeader
        title="Finance"
        subtitle={`${transactions.length} transactions`}
        action={
          <Button size="sm" variant="primary" onClick={() => navigate('/finance/new')}>
            <Plus className="size-4" />
            <span className="max-sm:sr-only">Add</span>
          </Button>
        }
      />

      {loading ? (
        <div className="px-4">
          <LoadingSkeleton variant="stat" count={3} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 px-4">
            <StatCard icon={TrendingUp} label="Income" value={formatMoney(totalIncome)} iconBgColor="emerald" />
            <StatCard icon={TrendingDown} label="Expenses" value={formatMoney(totalExpense)} iconBgColor="red" />
          </div>
          <div className="px-4 pt-3">
            <Card className={balance >= 0 ? 'border-l-4 border-l-emerald-500' : 'border-l-4 border-l-red-500'}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="text-xs text-muted-foreground">Balance</p>
                  <p className={`text-lg font-bold ${balance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {formatMoney(balance)}
                  </p>
                </div>
                <ArrowUpDown className={`size-8 ${balance >= 0 ? 'text-emerald-500' : 'text-red-500'}`} />
              </CardContent>
            </Card>
          </div>

          <SectionTitle>Recent Transactions</SectionTitle>
          <div className="px-4 pb-4">
            {sorted.length === 0 ? (
              <EmptyState
                icon={Wallet}
                title="No transactions yet"
                description="Record your first income or expense."
                action={
                  <Button size="md" onClick={() => navigate('/finance/new')}>
                    <Plus className="size-4" />
                    Add Transaction
                  </Button>
                }
              />
            ) : (
              sorted.map((t) => (
                <Card key={t.id}>
                  <CardContent className="flex items-center gap-3 p-3">
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg ${
                        t.type === 'income' ? 'bg-emerald-100' : 'bg-red-100'
                      }`}
                    >
                      {t.type === 'income' ? (
                        <TrendingUp className={`size-4 text-emerald-600`} />
                      ) : (
                        <TrendingDown className="size-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {t.description || t.category}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-muted-foreground">{t.date}</span>
                        <Badge variant="outline">{t.category}</Badge>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-semibold shrink-0 ${
                        t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '-'}
                      {formatMoney(t.amount)}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}
