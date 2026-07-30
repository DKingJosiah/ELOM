import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ImpactCounter } from '../components/impact-counter'
import { Img } from '../components/img'
import { springGentle } from '../lib/animations'
import { about } from '../lib/content'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About — Endless Love Outreach Ministry' },
      {
        name: 'description',
        content:
          'Learn about Endless Love Outreach Ministry (ELOM) — our mission, vision, team, and history serving the Dallas-Fort Worth community and beyond.',
      },
    ],
  }),
  component: About,
})

function FadeIn({
  children,
  delay = 0,
  y,
  x,
  className,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  x?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setTimeout(() => setShow(true), delay * 1000)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show
          ? 'translate(0,0)'
          : `translate(${x ?? 0}px,${y ?? 0}px)`,
        transition: `opacity 0.5s ease-out, transform 0.5s ease-out`,
      }}
    >
      {children}
    </div>
  )
}

function TeamCard({
  member,
  index,
}: {
  member: (typeof about.team.members)[0]
  index: number
}) {
  return (
    <FadeIn delay={index * 0.06} y={20} className="group">
      <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-tertiary relative">
        <Img
          src={member.image}
          alt={member.name}
          width={400}
          height={500}
          className="w-full h-full transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-text/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-white text-sm font-semibold">{member.name}</h3>
          <p
            className="text-white/60 text-xs mt-0.5"
            dangerouslySetInnerHTML={{ __html: member.role }}
          />
        </div>
      </div>
      <p className="text-sm text-text-secondary mt-3 leading-relaxed line-clamp-3">
        {member.description}
      </p>
    </FadeIn>
  )
}

function About() {
  return (
    <>
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-light/10 to-transparent pointer-events-none" />
        <div className="container-main relative">
          <div className="max-w-3xl">
            <FadeIn delay={0} y={12}>
              <h1 className="display text-4xl md:text-5xl lg:text-6xl text-text text-balance">
                {about.hero.headline}
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} y={12}>
              <div className="mt-10 space-y-5">
                {about.hero.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-base md:text-lg text-text-secondary leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-surface-secondary">
        <div className="container-main">
          <div className="max-w-3xl">
            <FadeIn y={16}>
              <h2 className="display text-3xl md:text-4xl text-text">
                Our mission
              </h2>
            </FadeIn>

            <FadeIn delay={0.1} y={12}>
              <div
                className="mt-8 p-8 md:p-10 border border-border rounded-2xl bg-surface"
                style={{ borderWidth: '0.5px' }}
              >
                <p
                  className="text-base md:text-lg text-text-secondary leading-relaxed italic"
                  dangerouslySetInnerHTML={{
                    __html: about.mission.statement,
                  }}
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.2} y={12}>
              <div className="mt-6 space-y-5">
                {about.mission.body.map((p, i) => (
                  <p
                    key={i}
                    className="text-base text-text-secondary leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-main max-w-5xl">
          <FadeIn y={16}>
            <div className="max-w-3xl">
              <h2 className="display text-3xl md:text-4xl text-text">
                {about.vision.headline}
              </h2>
              <p className="text-base text-text-secondary mt-4 leading-relaxed max-w-lg">
                {about.vision.subtitle}
              </p>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {about.vision.items.map((item, i) => (
              <FadeIn key={item.title} delay={0.1 + i * 0.1} y={16}>
                <div className="relative p-8 md:p-10 rounded-2xl bg-surface-inverse text-white overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
                  <div className="relative">
                    <h3 className="display text-2xl md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ImpactCounter variant="dark" />

      <section className="py-20 md:py-24 bg-surface-secondary">
        <div className="container-main">
          <div className="max-w-3xl">
            <FadeIn y={16}>
              <h2 className="display text-3xl md:text-4xl text-text">
                Our journey
              </h2>
            </FadeIn>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={springGentle}
              className="relative mt-12"
            >
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border hidden md:block" />
              <div className="space-y-0">
                {about.timeline.map((t, i) => (
                  <FadeIn key={t.year} delay={i * 0.06} x={-12}>
                    <div
                      className="flex gap-6 py-5 border-b last:border-0 md:pl-8 relative"
                      style={{
                        borderWidth: '0.5px',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div className="hidden md:block absolute left-[-5px] top-[26px] w-[10px] h-[10px] rounded-full bg-accent border-2 border-surface-secondary" />
                      <span className="text-sm font-semibold text-accent w-16 shrink-0 mt-px">
                        {t.year}
                      </span>
                      <span className="text-sm text-text-secondary">
                        {t.event}
                      </span>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-main max-w-5xl">
          <FadeIn y={16}>
            <h2 className="display text-3xl md:text-4xl text-text">
              {about.team.headline}
            </h2>
            <p className="text-base text-text-secondary mt-4 leading-relaxed max-w-xl">
              {about.team.subtitle}
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {about.team.members.map((t, i) => (
              <TeamCard key={t.name} member={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-surface-secondary">
        <div className="container-main max-w-4xl">
          <FadeIn y={16}>
            <h2 className="display text-3xl md:text-4xl text-text">
              Our partners
            </h2>
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {about.partners.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.06} y={8}>
                <div
                  className="p-6 border rounded-xl bg-surface"
                  style={{
                    borderWidth: '0.5px',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p
                    className="text-sm font-semibold text-text"
                    dangerouslySetInnerHTML={{ __html: p.name }}
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    {p.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
