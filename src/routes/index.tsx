import { Link, createFileRoute } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { HeroSection } from '../components/hero-section'
import { ImpactCounter } from '../components/impact-counter'
import { ChildrenGallery3D } from '../components/children-gallery-3d'
import { Img } from '../components/img'
import { fadeIn, fadeInLeft, fadeInRight, springGentle } from '../lib/animations'
import { home } from '../lib/content'

const programs = home.programs

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Endless Love Outreach Ministry — Hope for Those in Need' },
      {
        name: 'description',
        content:
          'Endless Love Outreach Ministry (ELOM) is a nonprofit, tax-exempt faith-based organization serving the body, spirit, and soul in the Dallas-Fort Worth community and beyond.',
      },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <HeroSection />

      <section className="py-24 md:py-32 bg-surface-secondary">
        <div className="container-main">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInLeft}
            transition={springGentle}
            className="max-w-2xl"
          >
            <h2 className="display text-4xl md:text-5xl text-text mt-4">
              {home.mission.headline}
            </h2>
            <p
              className="text-base md:text-lg text-text-secondary mt-4 leading-relaxed max-w-lg"
              dangerouslySetInnerHTML={{ __html: home.mission.body }}
            />
          </motion.div>
        </div>
      </section>

      <ChildrenGallery3D />

      <ImpactCounter />

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20">
          <Img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1920&auto=format&fit=crop"
            alt=""
            width={1920}
            height={1080}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            transition={springGentle}
            className="flex items-end justify-between mb-16"
          >
            <div className="max-w-xl">
              <h2 className="display text-4xl md:text-5xl text-text mt-4">
                What we do
              </h2>
            </div>
            <Link
              to="/programs"
              className="focus-ring hidden md:inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text transition-colors"
            >
              View all
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h9m0 0L7 2.5M10 6L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
            {programs.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={i % 2 === 0 ? fadeInLeft : fadeInRight}
                transition={{ ...springGentle, delay: i * 0.05 }}
                className="group relative bg-surface overflow-hidden"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <Img
                    src={p.image}
                    alt={p.title}
                    width={800}
                    height={450}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-8">
                  <h3 className="display text-2xl text-text">{p.title}</h3>
                  <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <span className="text-xs font-medium text-coral-ink bg-coral-soft px-3 py-1 rounded-full">
                      {p.impact}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-surface-inverse text-white">
        <div className="container-main text-center max-w-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            transition={springGentle}
          >
            <h2 className="display text-4xl md:text-5xl mt-4 text-balance">
              {home.cta.headline}
            </h2>
            <p className="text-base md:text-lg text-white/60 mt-4 leading-relaxed">
              {home.cta.body}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <Link
                to="/donate"
                className="focus-ring inline-flex items-center gap-2 bg-coral text-white hover:bg-coral-hover px-7 py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
              >
                Make a donation
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 6h9m0 0L7 2.5M10 6L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="focus-ring inline-flex items-center px-7 py-3.5 rounded-xl text-sm font-medium border border-white/10 text-white/80 hover:text-white hover:border-white/20 transition-all"
              >
                Get involved
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
