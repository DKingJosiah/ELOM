import { useEffect, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react'
import { Img } from '../components/img'
import { springGentle, fadeInUp } from '../lib/animations'
import { programs } from '../lib/content'

export const Route = createFileRoute('/programs')({
  head: () => ({
    meta: [
      { title: 'Programs — Endless Love Outreach Ministry' },
      {
        name: 'description',
        content:
          'Explore ELOM programs: counseling, youth mentoring, scholarships, sports, international missions, and community outreach serving the Dallas-Fort Worth area and beyond.',
      },
    ],
  }),
  component: Programs,
})

function ProgramCard({
  program,
  index,
}: {
  program: (typeof programs)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setShow(true)
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="md:min-h-[85dvh] flex items-center py-8">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ ...springGentle, delay: 0.1 }}
            className="relative w-full rounded-2xl overflow-hidden bg-surface-inverse"
          >
            <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
              <Img
                src={program.image}
                alt={program.title}
                width={1200}
                height={675}
                className="w-full h-full transition-all duration-1000 hover:scale-105"
              />
            </div>
            <div className="p-6 md:p-10">
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-light/80"
                role="status"
                aria-label={`Program ${index + 1} of ${programs.length}`}
              >
                Program {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="display text-2xl md:text-4xl lg:text-5xl text-white max-w-2xl mt-2">
                {program.title}
              </h2>
              <p className="text-white/60 text-sm md:text-base mt-1 md:mt-2 max-w-xl font-medium">
                {program.tagline}
              </p>
              <p className="text-white/50 text-xs md:text-sm mt-3 leading-relaxed max-w-xl md:line-clamp-3">
                {program.description}
              </p>
              <span className="inline-block mt-4 text-[11px] font-medium text-accent-light bg-white/10 px-3 py-1 rounded-full">
                {program.impact}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Programs() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ['start start', 'end end'] })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <div ref={scrollRef}>
      <motion.div
        initial="hidden"
        animate="visible"
        className="fixed top-16 md:top-18 left-0 right-0 z-40 h-1 bg-surface-tertiary"
        role="progressbar"
        aria-label="Program scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full bg-coral"
          style={{ width: progress ? `${progress.get()}%` : '0%' }}
        />
      </motion.div>

      <section className="relative pt-24 pb-8 md:pt-32 md:pb-12 overflow-hidden">
        <div className="container-main">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={springGentle}
            className="max-w-3xl"
          >
            <h1 className="display text-4xl md:text-5xl lg:text-6xl text-text text-balance">
              Serving body, spirit, and soul
            </h1>
            <p className="text-base md:text-lg text-text-secondary mt-4 leading-relaxed max-w-xl">
              From counseling and mentoring to international missions and sports
              programs — ELOM meets people where they are and walks with them
              toward a brighter future.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-main pb-20 md:pb-28 space-y-0">
        {programs.map((p, i) => (
          <ProgramCard key={p.id} program={p} index={i} />
        ))}
      </div>

      <section className="py-20 md:py-24 bg-surface-inverse text-white">
        <div className="container-main text-center max-w-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={springGentle}
          >
            <h2 className="display text-3xl md:text-4xl text-balance">
              Want to support a specific program?
            </h2>
            <p className="text-white/60 mt-4 text-base leading-relaxed">
              You can designate your donation to the program that matters most to
              you. Every dollar goes directly to the cause you care about.
            </p>
            <Link
              to="/donate"
              className="focus-ring inline-flex items-center gap-2 mt-8 bg-coral text-white hover:bg-coral-hover px-7 py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
            >
              Donate now
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h9m0 0L7 2.5M10 6L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
