import { lazy, Suspense } from 'react'

const Portfolio = lazy(() => import('./PortfolioApp'))
const demos = {
  '/demo/automobile': lazy(() => import('./demos/AutomobileDemo')),
  '/demo/real-estate': lazy(() => import('./demos/RealEstateDemo')),
  '/demo/ai': lazy(() => import('./demos/AiDemo')),
  '/demo/restaurant-izakaya': lazy(() => import('./demos/restaurants/RestaurantDemo')),
  '/demo/restaurant-fine': lazy(() => import('./demos/restaurants/RestaurantDemo')),
  '/demo/restaurant-indian': lazy(() => import('./demos/restaurants/RestaurantDemo')),
  '/demo/restaurants': lazy(() => import('./demos/restaurants/RestaurantDemo').then(m => ({default: m.RestaurantGallery}))),
} as const

export default function App() {
  const Demo = demos[window.location.pathname as keyof typeof demos]
  return <Suspense fallback={null}>{Demo ? <Demo /> : <Portfolio />}</Suspense>
}
