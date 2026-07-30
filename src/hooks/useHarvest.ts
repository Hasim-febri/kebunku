import { useHarvestStore } from '@/stores/harvestStore'

export function useHarvests() {
  const harvests = useHarvestStore((s) => s.harvests)
  const loading = useHarvestStore((s) => s.loading)
  const error = useHarvestStore((s) => s.error)
  const fetchHarvests = useHarvestStore((s) => s.fetchHarvests)
  const createHarvest = useHarvestStore((s) => s.createHarvest)
  const updateHarvest = useHarvestStore((s) => s.updateHarvest)
  const deleteHarvest = useHarvestStore((s) => s.deleteHarvest)
  return { harvests, loading, error, fetchHarvests, createHarvest, updateHarvest, deleteHarvest }
}

export function useHarvestsBySeason(seasonId: string | undefined) {
  return useHarvestStore((s) =>
    seasonId ? s.harvests.filter((h) => h.seasonId === seasonId) : [],
  )
}
