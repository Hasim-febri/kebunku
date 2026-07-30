import { create } from 'zustand'
import type { Season, CreateSeasonInput, UpdateSeasonInput } from '@/types/season'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

interface SeasonState {
  seasons: Season[]
  loading: boolean
  error: string | null
  fetchSeasons: () => Promise<void>
  createSeason: (input: CreateSeasonInput) => Promise<Season>
  updateSeason: (id: string, input: UpdateSeasonInput) => Promise<void>
  deleteSeason: (id: string) => Promise<void>
}

const seed: Season[] = [
  {
    id: 'seed-1',
    name: 'Dry Season Planting',
    commodity: 'Chili',
    plantingDate: '2026-03-01',
    estimatedHarvest: '2026-05-15',
    status: 'active',
    landArea: 2.5,
    description: 'Main dry season crop. Drip irrigation installed.',
    createdAt: '2026-02-20T08:00:00Z',
    updatedAt: '2026-03-01T08:00:00Z',
  },
  {
    id: 'seed-2',
    name: 'Wet Season Rice',
    commodity: 'Rice',
    plantingDate: '2026-09-01',
    estimatedHarvest: '2026-12-15',
    status: 'upcoming',
    landArea: 3.0,
    description: 'Rain-fed paddy field preparation.',
    createdAt: '2026-02-20T08:00:00Z',
    updatedAt: '2026-02-20T08:00:00Z',
  },
  {
    id: 'seed-3',
    name: 'Tomato Pilot',
    commodity: 'Tomato',
    plantingDate: '2026-01-10',
    estimatedHarvest: '2026-03-20',
    status: 'completed',
    landArea: 1.0,
    description: 'Small-scale tomato trial. Yield was good.',
    createdAt: '2026-01-05T08:00:00Z',
    updatedAt: '2026-03-25T08:00:00Z',
  },
]

export const useSeasonStore = create<SeasonState>((set) => ({
  seasons: [...seed],
  loading: false,
  error: null,

  fetchSeasons: async () => {
    set({ loading: true, error: null })
    try {
      await new Promise((r) => setTimeout(r, 300))
      set({ loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createSeason: async (input: CreateSeasonInput) => {
    const now = new Date().toISOString()
    const season: Season = {
      id: generateId(),
      name: input.name,
      commodity: input.commodity,
      plantingDate: input.plantingDate,
      estimatedHarvest: input.estimatedHarvest,
      status: input.status ?? 'upcoming',
      landArea: input.landArea,
      description: input.description ?? '',
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ seasons: [...state.seasons, season] }))
    return season
  },

  updateSeason: async (id: string, input: UpdateSeasonInput) => {
    set((state) => ({
      seasons: state.seasons.map((s) =>
        s.id === id ? { ...s, ...input, updatedAt: new Date().toISOString() } : s,
      ),
    }))
  },

  deleteSeason: async (id: string) => {
    set((state) => ({ seasons: state.seasons.filter((s) => s.id !== id) }))
  },
}))
