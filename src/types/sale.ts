export type SaleStatus = 'pending' | 'completed' | 'cancelled'

export interface Sale {
  id: string
  harvestId: string
  buyer: string
  quantity: number
  unit: string
  pricePerUnit: number
  totalAmount: number
  status: SaleStatus
  date: string
  notes: string
  createdAt: string
  updatedAt: string
}

export interface CreateSaleInput {
  harvestId: string
  buyer: string
  quantity: number
  unit?: string
  pricePerUnit: number
  status?: SaleStatus
  date: string
  notes?: string
}

export interface UpdateSaleInput {
  buyer?: string
  quantity?: number
  unit?: string
  pricePerUnit?: number
  status?: SaleStatus
  date?: string
  notes?: string
}
