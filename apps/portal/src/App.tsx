import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

const HistoryPage = lazy(() =>
  import('./pages/HistoryPage').then((module) => ({ default: module.HistoryPage })),
)
const EcosystemPage = lazy(() =>
  import('./pages/EcosystemPage').then((module) => ({ default: module.EcosystemPage })),
)
const TeamPage = lazy(() =>
  import('./pages/TeamPage').then((module) => ({ default: module.TeamPage })),
)
const NewsPage = lazy(() =>
  import('./pages/NewsPage').then((module) => ({ default: module.NewsPage })),
)
const RoadmapPage = lazy(() =>
  import('./pages/RoadmapPage').then((module) => ({ default: module.RoadmapPage })),
)
const PhaseDetailPage = lazy(() =>
  import('./pages/PhaseDetailPage').then((module) => ({ default: module.PhaseDetailPage })),
)
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((module) => ({ default: module.LegalPage })),
)

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="historia" element={<HistoryPage />} />
        <Route path="ecosistema" element={<EcosystemPage />} />
        <Route path="equipo" element={<TeamPage />} />
        <Route path="novedades" element={<NewsPage />} />
        <Route path="roadmap" element={<RoadmapPage />} />
        <Route path="roadmap/:phaseId" element={<PhaseDetailPage />} />
        <Route path="legal" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return <AppRoutes />
}
