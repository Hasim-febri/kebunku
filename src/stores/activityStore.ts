import { create } from 'zustand'
import type { Activity, CreateActivityInput, UpdateActivityInput } from '@/types/activity'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

interface ActivityState {
  activities: Activity[]
  loading: boolean
  error: string | null
  fetchActivities: () => Promise<void>
  createActivity: (input: CreateActivityInput) => Promise<Activity>
  updateActivity: (id: string, input: UpdateActivityInput) => Promise<void>
  deleteActivity: (id: string) => Promise<void>
}

const seed: Activity[] = [
  {
    id: 'act-1',
    seasonId: 'seed-1',
    title: 'Apply fertilizer',
    description: 'NPK 15-15-15 for chili beds',
    status: 'pending',
    date: '2026-03-05',
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-03-01T08:00:00Z',
  },
  {
    id: 'act-2',
    seasonId: 'seed-1',
    title: 'Check irrigation system',
    description: 'Inspect drippers and pipes',
    status: 'completed',
    date: '2026-03-02',
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-03-02T10:00:00Z',
  },
  {
    id: 'act-3',
    seasonId: 'seed-1',
    title: 'Weeding',
    description: 'Manual weeding of chili beds',
    status: 'in_progress',
    date: '2026-03-04',
    createdAt: '2026-03-03T08:00:00Z',
    updatedAt: '2026-03-04T08:00:00Z',
  },
]

export const useActivityStore = create<ActivityState>((set) => ({
  activities: [...seed],
  loading: false,
  error: null,

  fetchActivities: async () => {
    set({ loading: true, error: null })
    try {
      await new Promise((r) => setTimeout(r, 300))
      set({ loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createActivity: async (input: CreateActivityInput) => {
    const now = new Date().toISOString()
    const activity: Activity = {
      id: generateId(),
      seasonId: input.seasonId,
      title: input.title,
      description: input.description ?? '',
      status: input.status ?? 'pending',
      date: input.date,
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ activities: [...state.activities, activity] }))
    return activity
  },

  updateActivity: async (id: string, input: UpdateActivityInput) => {
    set((state) => ({
      activities: state.activities.map((a) =>
        a.id === id ? { ...a, ...input, updatedAt: new Date().toISOString() } : a,
      ),
    }))
  },

  deleteActivity: async (id: string) => {
    set((state) => ({ activities: state.activities.filter((a) => a.id !== id) }))
  },
}))
