import type { Season, CreateSeasonInput, UpdateSeasonInput } from '@/types/season'
import type { ISeasonRepository } from './ISeasonRepository'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

const seed: Season[] = [
  {
    id: 'seed-1', name: 'Dry Season Planting', commodity: 'Chili',
    plantingDate: '2026-03-01', estimatedHarvest: '2026-05-15',
    status: 'active', landArea: 2.5,
    description: 'Main dry season crop. Drip irrigation installed.',
    createdAt: '2026-02-20T08:00:00Z', updatedAt: '2026-03-01T08:00:00Z',
  },
  {
    id: 'seed-2', name: 'Wet Season Rice', commodity: 'Rice',
    plantingDate: '2026-09-01', estimatedHarvest: '2026-12-15',
    status: 'upcoming', landArea: 3.0,
    description: 'Rain-fed paddy field preparation.',
    createdAt: '2026-02-20T08:00:00Z', updatedAt: '2026-02-20T08:00:00Z',
  },
  {
    id: 'seed-3', name: 'Tomato Pilot', commodity: 'Tomato',
    plantingDate: '2026-01-10', estimatedHarvest: '2026-03-20',
    status: 'completed', landArea: 1.0,
    description: 'Small-scale tomato trial. Yield was good.',
    createdAt: '2026-01-05T08:00:00Z', updatedAt: '2026-03-25T08:00:00Z',
  },
]

export class SeasonMemoryRepository implements ISeasonRepository {
  private seasons: Season[] = [...seed]

  getAll(): Season[] {
    return [...this.seasons]
  }

  async findAll(): Promise<Season[]> {
    return this.getAll()
  }

  async findById(id: string): Promise<Season | null> {
    return this.seasons.find((s) => s.id === id) ?? null
  }

  async findActive(): Promise<Season | null> {
    return this.seasons.find((s) => s.status === 'active') ?? null
  }

  async findByStatus(status: Season['status']): Promise<Season[]> {
    return this.seasons.filter((s) => s.status === status)
  }

  async create(input: CreateSeasonInput): Promise<Season> {
    const now = new Date().toISOString()
    const status = input.status ?? 'upcoming'

    if (status === 'active') {
      this.deactivateAllOther()
    }

    const season: Season = {
      id: generateId(),
      name: input.name,
      commodity: input.commodity,
      plantingDate: input.plantingDate,
      estimatedHarvest: input.estimatedHarvest,
      status,
      landArea: input.landArea,
      description: input.description ?? '',
      createdAt: now,
      updatedAt: now,
    }

    this.seasons.push(season)
    return season
  }

  async update(id: string, input: UpdateSeasonInput): Promise<void> {
    if (input.status === 'active') {
      this.deactivateAllOther(id)
    }

    this.seasons = this.seasons.map((s) =>
      s.id === id ? { ...s, ...input, updatedAt: new Date().toISOString() } : s,
    )
  }

  async delete(id: string): Promise<void> {
    const target = this.seasons.find((s) => s.id === id)
    if (!target) return

    this.seasons = this.seasons.filter((s) => s.id !== id)

    if (target.status === 'active') {
      this.activateNewestRemaining()
    }
  }

  private deactivateAllOther(exceptId?: string) {
    this.seasons = this.seasons.map((s) =>
      s.id !== exceptId && s.status === 'active'
        ? { ...s, status: 'upcoming' as const, updatedAt: new Date().toISOString() }
        : s,
    )
  }

  private activateNewestRemaining() {
    const newest = this.seasons
      .filter((s) => s.status === 'upcoming')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

    if (newest) {
      this.seasons = this.seasons.map((s) =>
        s.id === newest.id
          ? { ...s, status: 'active' as const, updatedAt: new Date().toISOString() }
          : s,
      )
    }
  }
}
