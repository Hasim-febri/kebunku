import { Routes, Route } from 'react-router-dom'
import { Home } from '@/pages/Home'
import { Season } from '@/pages/Season'
import { SeasonNew } from '@/pages/SeasonNew'
import { SeasonEdit } from '@/pages/SeasonEdit'
import { Activity } from '@/pages/Activity'
import { Finance } from '@/pages/Finance'
import { Harvest } from '@/pages/Harvest'
import { Sale } from '@/pages/Sale'
import { SettingsPage } from '@/pages/Settings'
import { Report } from '@/pages/Report'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/season" element={<Season />} />
      <Route path="/season/new" element={<SeasonNew />} />
      <Route path="/season/:id/edit" element={<SeasonEdit />} />
      <Route path="/activity" element={<Activity />} />
      <Route path="/finance" element={<Finance />} />
      <Route path="/harvest" element={<Harvest />} />
      <Route path="/sale" element={<Sale />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/report" element={<Report />} />
    </Routes>
  )
}
