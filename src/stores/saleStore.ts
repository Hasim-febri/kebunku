import { create } from 'zustand'
import type { Sale, CreateSaleInput, UpdateSaleInput } from '@/types/sale'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

interface SaleState {
  sales: Sale[]
  loading: boolean
  error: string | null
  fetchSales: () => Promise<void>
  createSale: (input: CreateSaleInput) => Promise<Sale>
  updateSale: (id: string, input: UpdateSaleInput) => Promise<void>
  deleteSale: (id: string) => Promise<void>
}

const seed: Sale[] = [
  {
    id: 'sale-1',
    harvestId: 'harv-1',
    buyer: 'Local Market Cooperative',
    quantity: 200,
    unit: 'kg',
    pricePerUnit: 6000,
    totalAmount: 1200000,
    status: 'completed',
    date: '2026-03-22',
    notes: 'Cash payment upon delivery.',
    createdAt: '2026-03-22T10:00:00Z',
    updatedAt: '2026-03-22T10:00:00Z',
  },
]

export const useSaleStore = create<SaleState>((set) => ({
  sales: [...seed],
  loading: false,
  error: null,

  fetchSales: async () => {
    set({ loading: true, error: null })
    try {
      await new Promise((r) => setTimeout(r, 300))
      set({ loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createSale: async (input: CreateSaleInput) => {
    const now = new Date().toISOString()
    const sale: Sale = {
      id: generateId(),
      harvestId: input.harvestId,
      buyer: input.buyer,
      quantity: input.quantity,
      unit: input.unit ?? 'kg',
      pricePerUnit: input.pricePerUnit,
      totalAmount: input.quantity * input.pricePerUnit,
      status: input.status ?? 'pending',
      date: input.date,
      notes: input.notes ?? '',
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ sales: [...state.sales, sale] }))
    return sale
  },

  updateSale: async (id: string, input: UpdateSaleInput) => {
    set((state) => ({
      sales: state.sales.map((s) => {
        if (s.id !== id) return s
        const updated = { ...s, ...input, updatedAt: new Date().toISOString() }
        if (input.quantity !== undefined || input.pricePerUnit !== undefined) {
          updated.totalAmount =
            (input.quantity ?? s.quantity) * (input.pricePerUnit ?? s.pricePerUnit)
        }
        return updated
      }),
    }))
  },

  deleteSale: async (id: string) => {
    set((state) => ({ sales: state.sales.filter((s) => s.id !== id) }))
  },
}))
