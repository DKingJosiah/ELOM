import { useState, useEffect } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'motion/react'
import { springGentle } from '../lib/animations'

const links = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programs' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b hairline ${
        scrolled
          ? 'bg-surface/90 backdrop-blur-xl border-border'
          : 'bg-surface/70 backdrop-blur-sm border-border/20'
      }`}
    >
      <nav className="container-main flex items-center justify-between h-16 md:h-18" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2" aria-label="Home">
          <span className="w-2 h-2 rounded-full bg-coral" aria-hidden="true" />
          <span className="display text-lg font-medium text-text">ELOM</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`focus-ring px-4 py-2 text-sm rounded-lg transition-colors ${
                location.pathname === l.href
                  ? 'text-text bg-surface-secondary'
                  : 'text-text-secondary hover:text-text hover:bg-surface-secondary'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/donate"
            className="focus-ring ml-4 bg-coral hover:bg-coral-hover text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all active:scale-[0.97]"
          >
            Donate
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="focus-ring md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-secondary transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <div className="flex flex-col gap-1">
            <motion.span
              animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-px bg-text origin-center"
            />
            <motion.span
              animate={open ? { opacity: 0, x: -4 } : { opacity: 1, x: 0 }}
              className="block w-5 h-px bg-text"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-px bg-text origin-center"
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={springGentle}
            className="md:hidden overflow-hidden border-t hairline border-border bg-surface"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className={`focus-ring px-4 py-3 rounded-lg text-sm transition-colors ${
                    location.pathname === l.href
                      ? 'text-text bg-surface-secondary font-medium'
                      : 'text-text-secondary'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/donate"
                onClick={() => setOpen(false)}
                className="focus-ring mt-2 bg-coral hover:bg-coral-hover text-white text-center px-4 py-3 rounded-lg text-sm font-medium"
              >
                Donate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
