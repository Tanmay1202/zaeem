import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'
import Menu from './pages/Menu.tsx'
import NotFound from './pages/NotFound.tsx'

const TypeSpecimen = lazy(() => import('./pages/DevType.tsx'))
const DevContactSheet = lazy(() => import('./pages/DevContactSheet.tsx'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen bg-rice" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/dev/type" element={<TypeSpecimen />} />
          <Route path="/dev/contact-sheet" element={<DevContactSheet />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
