export type SeasonStatus = 'upcoming' | 'active' | 'completed' | 'cancelled'

export interface Season {
  id: string
  name: string
  commodity: string
  plantingDate: string
  estimatedHarvest: string
  status: SeasonStatus
  landArea: number
  description: string
  createdAt: string
  updatedAt: string
}

export interface CreateSeasonInput {
  name: string
  commodity: string
  plantingDate: string
  estimatedHarvest: string
  status?: SeasonStatus
  landArea: number
  description?: string
}

export interface UpdateSeasonInput {
  name?: string
  commodity?: string
  plantingDate?: string
  estimatedHarvest?: string
  status?: SeasonStatus
  landArea?: number
  description?: string
}
