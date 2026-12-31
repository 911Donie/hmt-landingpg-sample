import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import { nav, university } from '../data/site'
import { useAuth } from '../lib/auth'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [mobileSub, setMobileSub] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuth()
  const dropRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 160)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setDrop(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setDrop(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!drop) return
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDrop(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [drop])

  return (
    <>
      {/* Utility strip */}
      <div className="hidden bg-navy-950 text-[14px] text-white/80 lg:block">
        <div className="wrap flex h-9 items-center justify-between">
          <p>
            Admissions {university.admissionsYear} are open. Last date to apply: {university.applicationsClose}.{' '}
            <Link to="/admissions" className="text-gold underline underline-offset-2 hover:text-white">Details</Link>
          </p>
          <ul className="flex items-center gap-5">
            <li><a href={`tel:${university.admissionsPhone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white"><Phone className="h-3.5 w-3.5" aria-hidden />{university.admissionsPhone}</a></li>
            <li><a href={`mailto:${university.admissionsEmail}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail className="h-3.5 w-3.5" aria-hidden />{university.admissionsEmail}</a></li>
          </ul>
        </div>
      </div>

      {/* Logo row (sticky on small screens) */}
      <div className={`sticky top-0 z-50 border-b border-line bg-white transition-shadow duration-300 xl:static xl:border-b-0 ${scrolled ? 'shadow-md xl:shadow-none' : ''}`}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6 sm:h-[88px]">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/admissions#enquiry" className="hidden text-[15px] font-semibold text-navy underline decoration-gold underline-offset-4 hover:decoration-navy xl:block">
              Make an enquiry
            </Link>
            {user ? (
              <>
                <Link to="/my-application" className="hidden whitespace-nowrap text-[15px] font-semibold text-navy hover:underline lg:block">My application</Link>
                <button type="button" onClick={logout} className="btn-secondary hidden lg:inline-flex">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary hidden whitespace-nowrap lg:inline-flex">Log in</Link>
                <Link to="/register" className="btn-primary hidden lg:inline-flex">Register</Link>
              </>
            )}
            <Link to="/admissions" className="btn-gold hidden whitespace-nowrap sm:inline-flex">Apply now</Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 items-center gap-2 border border-navy/25 px-3 text-[15px] font-semibold text-navy xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden /> <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation (desktop, sticky) */}
      <nav aria-label="Main" className={`sticky top-0 z-50 hidden bg-navy transition-shadow duration-300 xl:block ${scrolled ? 'shadow-[0_6px_20px_-8px_rgba(0,0,0,0.45)]' : ''}`}>
        <ul className="wrap flex items-stretch">
          {nav.map((item) =>
            item.children ? (
              <li key={item.label} ref={dropRef} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <button
                  type="button"
                  aria-expanded={drop}
                  aria-controls="menu-academics"
                  onClick={(e) => (e.detail === 0 ? setDrop((v) => !v) : setDrop(true))}
                  className={`flex h-[52px] items-center gap-1 px-4 text-[15px] font-semibold text-white/90 hover:bg-navy-800 hover:text-white ${drop ? 'bg-navy-800' : ''}`}
                >
                  {item.label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${drop ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <AnimatePresence>
                {drop && (
                  <motion.ul
                    id="menu-academics"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full w-72 border border-t-0 border-line bg-white py-2 shadow-lg"
                  >
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link to={c.to} className="block px-5 py-2.5 text-[15px] text-navy hover:bg-ivory hover:underline">{c.label}</Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `flex h-[52px] items-center border-b-[3px] px-4 pt-[3px] text-[15px] font-semibold transition-colors ${
                      isActive ? 'border-transparent text-white' : 'border-transparent text-white/90 hover:bg-navy-800 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="relative flex h-full items-center">
                      {item.label}
                      {isActive && <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-[3px] h-[3px] bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    </span>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.3, 0.7, 0.4, 1] }}
            className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl xl:hidden"
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
              <span className="font-serif text-lg text-navy">Menu</span>
              <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center border border-navy/25 text-navy" aria-label="Close menu" autoFocus>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <ul className="flex-1 px-5 py-2">
              {nav.map((item) => (
                <li key={item.label} className="border-b border-line">
                  {item.children ? (
                    <>
                      <button type="button" onClick={() => setMobileSub((v) => !v)} aria-expanded={mobileSub} className="flex w-full items-center justify-between py-3.5 text-left text-[17px] font-semibold text-navy">
                        {item.label}
                        <ChevronDown className={`h-5 w-5 transition-transform ${mobileSub ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                      {mobileSub && (
                        <ul className="pb-3 pl-3">
                          {item.children.map((c) => (
                            <li key={c.label}><Link to={c.to} className="block py-2 text-[16px] text-navy/80 hover:underline">{c.label}</Link></li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink to={item.to} end className={({ isActive }) => `block py-3.5 text-[17px] font-semibold ${isActive ? 'text-gold-deep' : 'text-navy'}`}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-line p-5 text-[15px]">
              {user ? (
                <div className="flex items-center justify-between gap-3 pb-1">
                  <Link to="/my-application" className="font-semibold text-navy hover:underline">My application</Link>
                  <button type="button" onClick={logout} className="btn-secondary shrink-0">Log out</button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/login" className="btn-secondary justify-center">Log in</Link>
                  <Link to="/register" className="btn-primary justify-center">Register</Link>
                </div>
              )}
              <Link to="/admissions" className="btn-gold w-full justify-center">Apply now</Link>
              <p className="pt-2 text-muted">Admissions office: <a className="text-link" href={`tel:${university.admissionsPhone.replace(/\s/g, '')}`}>{university.admissionsPhone}</a></p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-navy/50 xl:hidden" onClick={() => setOpen(false)} aria-hidden />
        )}
      </AnimatePresence>
    </>
  )
}
