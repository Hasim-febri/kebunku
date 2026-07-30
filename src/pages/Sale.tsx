import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingCart, Plus } from 'lucide-react'
import { useSaleStore } from '@/stores/saleStore'
import { useSaleSummary } from '@/hooks/useSale'
import { PageHeader } from '@/components/PageHeader'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { SectionTitle } from '@/components/SectionTitle'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function Sale() {
  const navigate = useNavigate()
  const { sales, loading } = useSaleStore()
  const { totalRevenue, pendingAmount } = useSaleSummary()

  useEffect(() => {
    useSaleStore.getState().fetchSales()
  }, [])

  const sorted = [...sales].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  const statusBadge: Record<string, 'warning' | 'success' | 'danger'> = {
    pending: 'warning',
    completed: 'success',
    cancelled: 'danger',
  }

  return (
    <div>
      <PageHeader
        title="Sales"
        subtitle={`${sales.length} sale${sales.length !== 1 ? 's' : ''}`}
        action={
          <Button size="sm" variant="primary" onClick={() => navigate('/sale/new')}>
            <Plus className="size-4" />
            <span className="max-sm:sr-only">Add</span>
          </Button>
        }
      />

      {loading ? (
        <div className="px-4">
          <LoadingSkeleton variant="card" count={2} />
        </div>
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="No Sales Yet"
          description="Record your crop sales and track revenue."
          action={
            <Button size="md" onClick={() => navigate('/sale/new')}>
              <Plus className="size-4" />
              Add Sale
            </Button>
          }
        />
      ) : (
        <div className="px-4 pb-4">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-xs text-muted-foreground">Total Revenue</p>
                <p className="text-lg font-bold text-green-600 mt-1">
                  Rp{(totalRevenue / 1000).toFixed(0)}k
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-xs text-muted-foreground">Pending</p>
                <p className="text-lg font-bold text-orange-500 mt-1">
                  Rp{(pendingAmount / 1000).toFixed(0)}k
                </p>
              </CardContent>
            </Card>
          </div>

          <SectionTitle>All Sales</SectionTitle>
          <div className="space-y-2">
            {sorted.map((s) => (
              <Card key={s.id}>
                <CardContent className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{s.buyer}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{s.date}</p>
                    </div>
                    <Badge variant={statusBadge[s.status] ?? 'neutral'}>{s.status}</Badge>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {s.quantity} {s.unit} × Rp{s.pricePerUnit.toLocaleString('id-ID')}
                    </span>
                    <span className="font-semibold text-foreground">
                      Rp{s.totalAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                  {s.notes && (
                    <p className="mt-1 text-xs text-muted-foreground">{s.notes}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
