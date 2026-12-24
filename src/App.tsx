import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Layout from '@/components/layout/Layout'
import { LogoMark } from '@/components/ui/Logo'
import Home from '@/pages/Home'

// Home is eager (first paint); everything else is split into its own chunk.
const About = lazy(() => import('@/pages/About'))
const Program = lazy(() => import('@/pages/Program'))
const Syllabus = lazy(() => import('@/pages/Syllabus'))
const Materials = lazy(() => import('@/pages/Materials'))
const AdminApp = lazy(() => import('@/pages/admin/AdminApp'))
const Alumni = lazy(() => import('@/pages/Alumni'))
const Team = lazy(() => import('@/pages/Team'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Updates = lazy(() => import('@/pages/Updates'))
const UpdateDetail = lazy(() => import('@/pages/UpdateDetail'))
const GetInvolved = lazy(() => import('@/pages/GetInvolved'))
const Apply = lazy(() => import('@/pages/Apply'))
const Donate = lazy(() => import('@/pages/Donate'))
const Support = lazy(() => import('@/pages/Support'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white dark:bg-dark-bg" role="status" aria-label="Loading">
      <LogoMark className="h-16 animate-pulse" />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<Loading />}>
        <Routes>
          {/* Admin lives outside the public layout (no navbar/footer) */}
          <Route path="admin" element={<AdminApp />} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="program" element={<Program />} />
            <Route path="syllabus" element={<Syllabus />} />
            <Route path="materials" element={<Materials />} />
            <Route path="materials/:batchSlug" element={<Materials />} />
            <Route path="alumni" element={<Alumni />} />
            <Route path="team" element={<Team />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="updates" element={<Updates />} />
            <Route path="updates/:slug" element={<UpdateDetail />} />
            <Route path="get-involved" element={<GetInvolved />} />
            <Route path="apply" element={<Apply />} />
            <Route path="donate" element={<Donate />} />
            <Route path="support" element={<Support />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}
