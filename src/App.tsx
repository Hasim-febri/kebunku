import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppRoutes } from '@/routes'
import { AppLayout } from '@/components/AppLayout'

export function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <AppRoutes />
      </AppLayout>
      <Toaster richColors position="top-center" />
    </BrowserRouter>
  )
}
