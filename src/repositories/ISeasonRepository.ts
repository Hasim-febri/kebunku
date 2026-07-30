import type { Season, CreateSeasonInput, UpdateSeasonInput } from '@/types/season'

export interface ISeasonRepository {
  findAll(): Promise<Season[]>
  findById(id: string): Promise<Season | null>
  findActive(): Promise<Season | null>
  findByStatus(status: Season['status']): Promise<Season[]>
  create(input: CreateSeasonInput): Promise<Season>
  update(id: string, input: UpdateSeasonInput): Promise<void>
  delete(id: string): Promise<void>
}
