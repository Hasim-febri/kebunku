import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wheat, Plus } from 'lucide-react'
import { useHarvestStore } from '@/stores/harvestStore'
import { PageHeader } from '@/components/PageHeader'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { SectionTitle } from '@/components/SectionTitle'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function Harvest() {
  const navigate = useNavigate()
  const { harvests, loading } = useHarvestStore()

  useEffect(() => {
    useHarvestStore.getState().fetchHarvests()
  }, [])

  const sorted = [...harvests].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  const totalQuantity = harvests.reduce((s, h) => s + h.quantity, 0)

  return (
    <div>
      <PageHeader
        title="Harvest"
        subtitle={`${totalQuantity} kg total`}
        action={
          <Button size="sm" variant="primary" onClick={() => navigate('/harvest/new')}>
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
          icon={Wheat}
          title="No Harvest Yet"
          description="Record your harvest yields and track production."
          action={
            <Button size="md" onClick={() => navigate('/harvest/new')}>
              <Plus className="size-4" />
              Record Harvest
            </Button>
          }
        />
      ) : (
        <div className="space-y-3 px-4 pb-4">
          <SectionTitle>Harvest Records</SectionTitle>
          {sorted.map((h) => (
            <Card key={h.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">{h.commodity}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{h.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">
                      {h.quantity} {h.unit}
                    </p>
                    {h.quality && <Badge variant="primary">{h.quality}</Badge>}
                  </div>
                </div>
                {h.notes && (
                  <p className="mt-2 text-xs text-muted-foreground">{h.notes}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
