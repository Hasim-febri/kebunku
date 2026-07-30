import { useEffect } from 'react'
import { ListChecks, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useActivities, useUpdateActivity } from '@/hooks/useActivity'
import { useActivityStore } from '@/stores/activityStore'
import { PageHeader } from '@/components/PageHeader'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { SectionTitle } from '@/components/SectionTitle'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const statusBadge: Record<string, 'warning' | 'info' | 'success'> = {
  pending: 'warning',
  in_progress: 'info',
  completed: 'success',
}

const statusOrder = { pending: 0, in_progress: 1, completed: 2 }

export function Activity() {
  const navigate = useNavigate()
  const { activities, loading } = useActivities()
  const updateActivity = useUpdateActivity()

  useEffect(() => {
    useActivityStore.getState().fetchActivities()
  }, [])

  const sorted = [...activities].sort(
    (a, b) => (statusOrder[a.status] ?? 0) - (statusOrder[b.status] ?? 0),
  )

  const pendingCount = activities.filter((a) => a.status === 'pending').length

  const toggleStatus = async (id: string, current: string) => {
    const next = current === 'pending' ? 'in_progress' : current === 'in_progress' ? 'completed' : 'pending'
    await updateActivity(id, { status: next })
  }

  return (
    <div>
      <PageHeader
        title="Activities"
        subtitle={`${pendingCount} pending`}
        action={
          <Button size="sm" variant="primary" onClick={() => navigate('/activity/new')}>
            <Plus className="size-4" />
            <span className="max-sm:sr-only">Add</span>
          </Button>
        }
      />

      {loading ? (
        <div className="px-4">
          <LoadingSkeleton variant="list" count={5} />
        </div>
      ) : sorted.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title="No Activities Yet"
          description="Plan your farm activities and track daily tasks."
          action={
            <Button size="md" onClick={() => navigate('/activity/new')}>
              <Plus className="size-4" />
              Add Activity
            </Button>
          }
        />
      ) : (
        <div className="px-4 pb-4">
          <SectionTitle>All Activities</SectionTitle>
          <div className="space-y-2">
            {sorted.map((a) => (
              <Card key={a.id}>
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(a.id, a.status)}
                      className={`mt-0.5 size-5 shrink-0 rounded-full border-2 transition-colors ${
                        a.status === 'completed'
                          ? 'border-green-500 bg-green-500'
                          : a.status === 'in_progress'
                            ? 'border-orange-400 border-dashed'
                            : 'border-gray-300'
                      }`}
                    >
                      {a.status === 'completed' && (
                        <svg viewBox="0 0 20 20" fill="white" className="size-full">
                          <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                        </svg>
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-sm font-medium truncate ${
                            a.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'
                          }`}
                        >
                          {a.title}
                        </p>
                        <Badge variant={statusBadge[a.status] ?? 'neutral'}>
                          {a.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      {a.description && (
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          {a.description}
                        </p>
                      )}
                      <p className="text-[10px] text-muted-foreground mt-1">{a.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
