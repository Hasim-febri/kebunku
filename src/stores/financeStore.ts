import { create } from 'zustand'
import type { Transaction, CreateTransactionInput, UpdateTransactionInput } from '@/types/finance'

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

interface FinanceState {
  transactions: Transaction[]
  loading: boolean
  error: string | null
  fetchTransactions: () => Promise<void>
  createTransaction: (input: CreateTransactionInput) => Promise<Transaction>
  updateTransaction: (id: string, input: UpdateTransactionInput) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
}

const seed: Transaction[] = [
  {
    id: 'fin-1',
    seasonId: 'seed-1',
    type: 'expense',
    category: 'seeds',
    amount: 150000,
    description: 'Chili seeds - 5 packs',
    date: '2026-02-25',
    createdAt: '2026-02-25T08:00:00Z',
    updatedAt: '2026-02-25T08:00:00Z',
  },
  {
    id: 'fin-2',
    seasonId: 'seed-1',
    type: 'expense',
    category: 'fertilizer',
    amount: 300000,
    description: 'NPK 15-15-15 (50kg)',
    date: '2026-02-28',
    createdAt: '2026-02-28T08:00:00Z',
    updatedAt: '2026-02-28T08:00:00Z',
  },
  {
    id: 'fin-3',
    seasonId: 'seed-3',
    type: 'income',
    category: 'harvest_sale',
    amount: 1200000,
    description: 'Tomato harvest sale to local market',
    date: '2026-03-22',
    createdAt: '2026-03-22T08:00:00Z',
    updatedAt: '2026-03-22T08:00:00Z',
  },
]

export const useFinanceStore = create<FinanceState>((set) => ({
  transactions: [...seed],
  loading: false,
  error: null,

  fetchTransactions: async () => {
    set({ loading: true, error: null })
    try {
      await new Promise((r) => setTimeout(r, 300))
      set({ loading: false })
    } catch (e) {
      set({ error: (e as Error).message, loading: false })
    }
  },

  createTransaction: async (input: CreateTransactionInput) => {
    const now = new Date().toISOString()
    const transaction: Transaction = {
      id: generateId(),
      seasonId: input.seasonId,
      type: input.type,
      category: input.category,
      amount: input.amount,
      description: input.description ?? '',
      date: input.date,
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ transactions: [...state.transactions, transaction] }))
    return transaction
  },

  updateTransaction: async (id: string, input: UpdateTransactionInput) => {
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...input, updatedAt: new Date().toISOString() } : t,
      ),
    }))
  },

  deleteTransaction: async (id: string) => {
    set((state) => ({ transactions: state.transactions.filter((t) => t.id !== id) }))
  },
}))
