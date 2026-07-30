export interface Harvest {
  id: string
  seasonId: string
  commodity: string
  quantity: number
  unit: string
  quality: string
  date: string
  notes: string
  createdAt: string
  updatedAt: string
}

export interface CreateHarvestInput {
  seasonId: string
  commodity: string
  quantity: number
  unit?: string
  quality?: string
  date: string
  notes?: string
}

export interface UpdateHarvestInput {
  commodity?: string
  quantity?: number
  unit?: string
  quality?: string
  date?: string
  notes?: string
}
