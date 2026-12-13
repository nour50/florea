import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import { InquiryProvider } from './state/inquiry'

const Collections = lazy(() => import('./pages/Collections'))
const CollectionPage = lazy(() => import('./pages/CollectionPage'))
const Atlas = lazy(() => import('./pages/Atlas'))
const VarietyPage = lazy(() => import('./pages/VarietyPage'))
const PaletteStudio = lazy(() => import('./pages/PaletteStudio'))
const Seasons = lazy(() => import('./pages/Seasons'))
const Cultivation = lazy(() => import('./pages/Cultivation'))
const Wholesale = lazy(() => import('./pages/Wholesale'))
const Inquiry = lazy(() => import('./pages/Inquiry'))
const Story = lazy(() => import('./pages/Story'))
const Journal = lazy(() => import('./pages/Journal'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const Partner = lazy(() => import('./pages/Partner'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Credits = lazy(() => import('./pages/Credits'))
const NotFound = lazy(() => import('./pages/NotFound'))

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/collections', element: <Collections /> },
        { path: '/collections/:slug', element: <CollectionPage /> },
        { path: '/atlas', element: <Atlas /> },
        { path: '/atlas/:slug', element: <VarietyPage /> },
        { path: '/palette-studio', element: <PaletteStudio /> },
        { path: '/seasons', element: <Seasons /> },
        { path: '/cultivation', element: <Cultivation /> },
        { path: '/wholesale', element: <Wholesale /> },
        { path: '/inquiry', element: <Inquiry /> },
        { path: '/story', element: <Story /> },
        { path: '/journal', element: <Journal /> },
        { path: '/journal/:slug', element: <ArticlePage /> },
        { path: '/partner', element: <Partner /> },
        { path: '/privacy', element: <Privacy /> },
        { path: '/credits', element: <Credits /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') },
)

export default function App() {
  return (
    <InquiryProvider>
      <RouterProvider router={router} />
    </InquiryProvider>
  )
}
