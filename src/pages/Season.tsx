import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sprout, MoreVertical, Plus } from 'lucide-react'
import { useSeasons, useDeleteSeason } from '@/hooks/useSeason'
import { PageHeader } from '@/components/PageHeader'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { FloatingActionButton } from '@/components/FloatingActionButton'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const statusBadge: Record<string, 'primary' | 'success' | 'warning' | 'neutral'> = {
  active: 'primary',
  completed: 'success',
  upcoming: 'warning',
  cancelled: 'neutral',
}

export function Season() {
  const navigate = useNavigate()
  const { seasons, loading } = useSeasons()
  const deleteSeason = useDeleteSeason()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const sorted = [...seasons].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  return (
    <div>
      <PageHeader
        title="Seasons"
        subtitle={`${seasons.length} season${seasons.length !== 1 ? 's' : ''}`}
        action={
          <Button size="sm" variant="primary" onClick={() => navigate('/season/new')}>
            <Plus className="size-4" />
            <span className="max-sm:sr-only">Add</span>
          </Button>
        }
      />

      {loading ? (
        <div className="px-4">
          <LoadingSkeleton variant="card" count={3} />
        </div>
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={Sprout}
          title="No Season Yet"
          description="Start your first planting season."
          action={
            <Button size="md" onClick={() => navigate('/season/new')}>
              <Plus className="size-4" />
              Add Season
            </Button>
          }
        />
      ) : (
        <div className="space-y-3 px-4 pb-4">
          {sorted.map((s) => (
            <Card
              key={s.id}
              className="overflow-hidden cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => navigate(`/season/${s.id}/edit`)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground truncate">{s.name}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{s.commodity}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setDeleteId(s.id)
                    }}
                    className="p-1 text-muted-foreground hover:text-foreground -mr-1 -mt-1"
                  >
                    <MoreVertical className="size-4" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge variant={statusBadge[s.status] ?? 'neutral'}>{s.status}</Badge>
                  <Badge variant="outline">{s.landArea} ha</Badge>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Planting</span>
                    <p className="font-medium text-foreground">{s.plantingDate}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Harvest</span>
                    <p className="font-medium text-foreground">{s.estimatedHarvest}</p>
                  </div>
                </div>

                {s.description && (
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{s.description}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <FloatingActionButton onClick={() => navigate('/season/new')} />

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Season"
        message="Are you sure you want to delete this season? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
        onConfirm={async () => {
          if (deleteId) await deleteSeason(deleteId)
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
