import { useSaleStore } from '@/stores/saleStore'

export function useSales() {
  const sales = useSaleStore((s) => s.sales)
  const loading = useSaleStore((s) => s.loading)
  const error = useSaleStore((s) => s.error)
  const fetchSales = useSaleStore((s) => s.fetchSales)
  const createSale = useSaleStore((s) => s.createSale)
  const updateSale = useSaleStore((s) => s.updateSale)
  const deleteSale = useSaleStore((s) => s.deleteSale)
  return { sales, loading, error, fetchSales, createSale, updateSale, deleteSale }
}

export function useSalesByHarvest(harvestId: string | undefined) {
  return useSaleStore((s) =>
    harvestId ? s.sales.filter((sa) => sa.harvestId === harvestId) : [],
  )
}

export function useSaleSummary() {
  const sales = useSaleStore((s) => s.sales)
  const totalRevenue = sales.filter((s) => s.status === 'completed').reduce((sum, s) => sum + s.totalAmount, 0)
  const pendingAmount = sales.filter((s) => s.status === 'pending').reduce((sum, s) => sum + s.totalAmount, 0)
  return { totalRevenue, pendingAmount, saleCount: sales.length }
}
