import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { ModulePage } from './pages/ModulePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OfflinePage } from './pages/OfflinePage'
import { SettingsPage } from './pages/SettingsPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="calculadora" element={<ModulePage moduleKey="calculator" />} />
        <Route path="partes" element={<ModulePage moduleKey="parts" />} />
        <Route path="academia" element={<ModulePage moduleKey="academy" />} />
        <Route path="biblioteca" element={<ModulePage moduleKey="library" />} />
        <Route path="labs" element={<ModulePage moduleKey="labs" />} />
        <Route path="perfil" element={<ModulePage moduleKey="profile" />} />
        <Route path="ajustes" element={<SettingsPage />} />
        <Route path="offline" element={<OfflinePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return <AppRoutes />
}
