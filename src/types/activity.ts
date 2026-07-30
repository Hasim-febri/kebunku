export type ActivityStatus = 'pending' | 'in_progress' | 'completed'

export interface Activity {
  id: string
  seasonId: string
  title: string
  description: string
  status: ActivityStatus
  date: string
  createdAt: string
  updatedAt: string
}

export interface CreateActivityInput {
  seasonId: string
  title: string
  description?: string
  status?: ActivityStatus
  date: string
}

export interface UpdateActivityInput {
  title?: string
  description?: string
  status?: ActivityStatus
  date?: string
}
