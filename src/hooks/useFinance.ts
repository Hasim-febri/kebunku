import { useFinanceStore } from '@/stores/financeStore'

export function useTransactions() {
  const transactions = useFinanceStore((s) => s.transactions)
  const loading = useFinanceStore((s) => s.loading)
  const error = useFinanceStore((s) => s.error)
  const fetchTransactions = useFinanceStore((s) => s.fetchTransactions)
  const createTransaction = useFinanceStore((s) => s.createTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
  return { transactions, loading, error, fetchTransactions, createTransaction, updateTransaction, deleteTransaction }
}

export function useTransactionsBySeason(seasonId: string | undefined) {
  return useFinanceStore((s) =>
    seasonId ? s.transactions.filter((t) => t.seasonId === seasonId) : [],
  )
}

export function useFinanceSummary() {
  const transactions = useFinanceStore((s) => s.transactions)
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalExpense
  return { totalIncome, totalExpense, balance, transactionCount: transactions.length }
}
