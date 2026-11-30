import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { springHeavy, springGentle } from '../lib/animations'
import { home } from '../lib/content'

const { hero } = home

export function HeroSection() {
  return (
    <section className="relative min-h-[90dvh] flex items-center bg-surface overflow-hidden" aria-label="Hero">
      <div className="absolute inset-0 bg-gradient-to-b from-coral-soft/60 to-transparent pointer-events-none" />

      <div className="container-main relative z-10 w-full pt-28 pb-20 md:pt-40 md:pb-28">
        <h1 className="sr-only">
          {`Endless Love Outreach Ministry (ELOM) — ${hero.stat} ${hero.statLabel}`}
        </h1>
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springGentle}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-coral-soft text-coral-ink text-xs font-medium rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-coral" aria-hidden="true" />
              501(c)(3) Faith-Based Nonprofit
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...springHeavy, delay: 0.15 }}
            className="display text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] text-text mt-8 leading-[0.88] tracking-tight"
          >
            {hero.stat}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springGentle, delay: 0.3 }}
            className="text-xl md:text-2xl text-text mt-2 font-medium"
          >
            {hero.statLabel}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springGentle, delay: 0.4 }}
            className="text-sm md:text-base text-text-secondary mt-1 tracking-wide"
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springGentle, delay: 0.5 }}
            className="text-base md:text-lg text-text-secondary mt-8 max-w-xl leading-relaxed"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springGentle, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <Link
              to="/donate"
              className="focus-ring inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-6 py-3 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
            >
              Make a donation
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-white/70" aria-hidden="true">
                <path d="M1 6h9m0 0L7 2.5M10 6L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              to="/programs"
              className="focus-ring inline-flex items-center px-6 py-3 rounded-xl text-sm font-medium border hairline border-border text-text hover:bg-surface-secondary transition-all active:scale-[0.97]"
            >
              Our programs
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
