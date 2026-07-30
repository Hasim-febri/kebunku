import { useSeasonStore } from '@/stores/seasonStore'
import type { Season } from '@/types/season'

export function useSeasons() {
  const seasons = useSeasonStore((s) => s.seasons)
  const loading = useSeasonStore((s) => s.loading)
  const error = useSeasonStore((s) => s.error)
  const fetchSeasons = useSeasonStore((s) => s.fetchSeasons)
  const createSeason = useSeasonStore((s) => s.createSeason)
  const updateSeason = useSeasonStore((s) => s.updateSeason)
  const deleteSeason = useSeasonStore((s) => s.deleteSeason)
  return { seasons, loading, error, fetchSeasons, createSeason, updateSeason, deleteSeason }
}

export function useSeason(id: string | undefined) {
  const season = useSeasonStore((s) => s.seasons.find((se) => se.id === id) ?? null)
  const updateSeason = useSeasonStore((s) => s.updateSeason)
  const deleteSeason = useSeasonStore((s) => s.deleteSeason)
  return { season, updateSeason, deleteSeason }
}

export function useSeasonsByStatus(status: Season['status']) {
  return useSeasonStore((s) => s.seasons.filter((se) => se.status === status))
}

export function useCreateSeason() {
  return useSeasonStore((s) => s.createSeason)
}

export function useUpdateSeason() {
  return useSeasonStore((s) => s.updateSeason)
}

export function useDeleteSeason() {
  return useSeasonStore((s) => s.deleteSeason)
}
