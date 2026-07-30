import { create } from 'zustand'
import { SeasonMemoryRepository } from '@/repositories/SeasonMemoryRepository'
import type { Season, CreateSeasonInput, UpdateSeasonInput } from '@/types/season'

const repo = new SeasonMemoryRepository()

interface SeasonState {
  seasons: Season[]
  loading: boolean
  error: string | null
  fetchSeasons: () => Promise<void>
  createSeason: (input: CreateSeasonInput) => Promise<Season>
  updateSeason: (id: string, input: UpdateSeasonInput) => Promise<void>
  deleteSeason: (id: string) => Promise<void>
}

export const useSeasonStore = create<SeasonState>((set) => ({
  seasons: repo.getAll(),
  loading: false,
  error: null,

  fetchSeasons: async () => {
    set({ loading: true, error: null })
    try {
      const seasons = await repo.findAll()
      set({ seasons, loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createSeason: async (input: CreateSeasonInput) => {
    const season = await repo.create(input)
    set({ seasons: repo.getAll() })
    return season
  },

  updateSeason: async (id: string, input: UpdateSeasonInput) => {
    await repo.update(id, input)
    set({ seasons: repo.getAll() })
  },

  deleteSeason: async (id: string) => {
    await repo.delete(id)
    set({ seasons: repo.getAll() })
  },
}))
