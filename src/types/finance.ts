export type TransactionType = 'income' | 'expense'
export type TransactionCategory =
  | 'seeds'
  | 'fertilizer'
  | 'pesticide'
  | 'labor'
  | 'equipment'
  | 'transport'
  | 'utilities'
  | 'harvest_sale'
  | 'other'

export interface Transaction {
  id: string
  seasonId: string
  type: TransactionType
  category: TransactionCategory
  amount: number
  description: string
  date: string
  createdAt: string
  updatedAt: string
}

export interface CreateTransactionInput {
  seasonId: string
  type: TransactionType
  category: TransactionCategory
  amount: number
  description?: string
  date: string
}

export interface UpdateTransactionInput {
  type?: TransactionType
  category?: TransactionCategory
  amount?: number
  description?: string
  date?: string
}
