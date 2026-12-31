import { Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ScrollManager from './components/ScrollManager'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import About from './pages/About'
import Programme from './pages/Programme'
import Placements from './pages/Placements'
import Admissions from './pages/Admissions'
import Contact from './pages/Contact'
import Account from './pages/Account'
import MyApplication from './pages/MyApplication'
import NotFound from './pages/NotFound'

const routes = [
  { path: '/', el: <Home /> },
  { path: '/about', el: <About /> },
  { path: '/hotel-management', el: <Programme /> },
  { path: '/placements', el: <Placements /> },
  { path: '/admissions', el: <Admissions /> },
  { path: '/contact', el: <Contact /> },
  { path: '/login', el: <Account mode="login" /> },
  { path: '/register', el: <Account mode="register" /> },
  { path: '/my-application', el: <MyApplication /> },
  { path: '*', el: <NotFound /> },
]

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only z-[100] bg-gold px-4 py-3 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes location={location} key={location.pathname}>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={<PageTransition>{r.el}</PageTransition>} />
          ))}
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      </div>
    </MotionConfig>
  )
}
