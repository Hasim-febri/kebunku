import { create } from 'zustand'
import type { Harvest, CreateHarvestInput, UpdateHarvestInput } from '@/types/harvest'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

interface HarvestState {
  harvests: Harvest[]
  loading: boolean
  error: string | null
  fetchHarvests: () => Promise<void>
  createHarvest: (input: CreateHarvestInput) => Promise<Harvest>
  updateHarvest: (id: string, input: UpdateHarvestInput) => Promise<void>
  deleteHarvest: (id: string) => Promise<void>
}

const seed: Harvest[] = [
  {
    id: 'harv-1',
    seasonId: 'seed-3',
    commodity: 'Tomato',
    quantity: 200,
    unit: 'kg',
    quality: 'Grade A',
    date: '2026-03-20',
    notes: 'First harvest. Good quality, sold immediately.',
    createdAt: '2026-03-20T08:00:00Z',
    updatedAt: '2026-03-20T08:00:00Z',
  },
]

export const useHarvestStore = create<HarvestState>((set) => ({
  harvests: [...seed],
  loading: false,
  error: null,

  fetchHarvests: async () => {
    set({ loading: true, error: null })
    try {
      await new Promise((r) => setTimeout(r, 300))
      set({ loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createHarvest: async (input: CreateHarvestInput) => {
    const now = new Date().toISOString()
    const harvest: Harvest = {
      id: generateId(),
      seasonId: input.seasonId,
      commodity: input.commodity,
      quantity: input.quantity,
      unit: input.unit ?? 'kg',
      quality: input.quality ?? '',
      date: input.date,
      notes: input.notes ?? '',
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ harvests: [...state.harvests, harvest] }))
    return harvest
  },

  updateHarvest: async (id: string, input: UpdateHarvestInput) => {
    set((state) => ({
      harvests: state.harvests.map((h) =>
        h.id === id ? { ...h, ...input, updatedAt: new Date().toISOString() } : h,
      ),
    }))
  },

  deleteHarvest: async (id: string) => {
    set((state) => ({ harvests: state.harvests.filter((h) => h.id !== id) }))
  },
}))
