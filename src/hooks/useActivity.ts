import { useActivityStore } from '@/stores/activityStore'

export function useActivities() {
  const activities = useActivityStore((s) => s.activities)
  const loading = useActivityStore((s) => s.loading)
  const error = useActivityStore((s) => s.error)
  const fetchActivities = useActivityStore((s) => s.fetchActivities)
  const createActivity = useActivityStore((s) => s.createActivity)
  const updateActivity = useActivityStore((s) => s.updateActivity)
  const deleteActivity = useActivityStore((s) => s.deleteActivity)
  return { activities, loading, error, fetchActivities, createActivity, updateActivity, deleteActivity }
}

export function useActivitiesBySeason(seasonId: string | undefined) {
  return useActivityStore((s) =>
    seasonId ? s.activities.filter((a) => a.seasonId === seasonId) : [],
  )
}

export function useCreateActivity() {
  return useActivityStore((s) => s.createActivity)
}

export function useUpdateActivity() {
  return useActivityStore((s) => s.updateActivity)
}

export function useDeleteActivity() {
  return useActivityStore((s) => s.deleteActivity)
}
