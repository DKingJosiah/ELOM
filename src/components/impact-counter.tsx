import { motion } from 'motion/react'
import { fadeIn, fadeInLeft, stagger, springGentle } from '../lib/animations'
import impactContent from '@/content/impact.json'

type ImpactProps = {
  variant?: 'light' | 'dark'
}

export function ImpactCounter({ variant = 'dark' }: ImpactProps) {
  const isLight = variant === 'light'

  return (
    <section className={`py-24 md:py-32 ${isLight ? 'bg-surface' : 'bg-surface-inverse'}`}>
      <div className="container-main">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={`max-w-lg mx-auto relative ${isLight ? '' : ''}`}
        >
          <div className="relative pl-10 md:pl-14">
            <div className={`absolute left-0 top-0 bottom-0 w-px ${isLight ? 'bg-border' : 'bg-border-light/40'}`} />
            <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${isLight ? 'bg-border/30' : 'bg-border-light/15'}`} style={{ left: '2px' }} />
            <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-coral" />
            <div className="absolute left-[-4px] bottom-0 w-2 h-2 rounded-full bg-coral" />

            <motion.div variants={stagger} className="space-y-0">
              <motion.div variants={fadeIn} transition={springGentle}>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${isLight ? 'text-text-secondary' : 'text-border-light/70'}`}>
                    Impact Ledger
                  </span>
                  <span className={`text-[10px] font-mono ${isLight ? 'text-text-secondary/50' : 'text-border-light/40'}`}>
                    / ELOM
                  </span>
                </div>
                <div className={`w-full h-px mb-6 ${isLight ? 'bg-border' : 'bg-border-light/30'}`} />
                <div className={`w-full h-px mb-6 -mt-[5px] ${isLight ? 'bg-border/40' : 'bg-border-light/15'}`} />
              </motion.div>

              <motion.div variants={fadeIn} transition={{ ...springGentle, delay: 0.1 }}>
                <p className={`text-xs font-mono tracking-wider ${isLight ? 'text-text-secondary' : 'text-border-light/60'}`}>
                  Since {impactContent.since}
                </p>
              </motion.div>

              <div className="mt-8 space-y-5">
                {impactContent.ledger.map((item, i) => (
                  <motion.div
                    key={item.label}
                    variants={fadeInLeft}
                    transition={{ ...springGentle, delay: i * 0.1 }}
                    className="flex items-start gap-4 md:gap-6 pb-5 border-b"
                    style={{ borderBottomWidth: '0.5px', borderColor: isLight ? 'var(--color-border)' : 'rgba(207, 230, 234, 0.25)' }}
                  >
                    <span className={`font-mono text-lg md:text-xl tabular-nums tracking-tight shrink-0 w-20 text-right ${isLight ? 'text-accent' : 'text-accent-light'}`}>
                      {item.value.padStart?.(8, '\u00A0') ?? item.value}
                    </span>
                    <span className={`text-sm leading-relaxed ${isLight ? 'text-text-secondary' : 'text-white/70'}`}>
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeIn} transition={{ ...springGentle, delay: 0.4 }}>
                <div className={`w-full h-px mt-8 ${isLight ? 'bg-border' : 'bg-border-light/30'}`} />
                <div className={`w-full h-px -mt-[5px] ${isLight ? 'bg-border/40' : 'bg-border-light/15'}`} />
                <p className={`text-[9px] font-semibold uppercase tracking-[0.25em] mt-4 text-right ${isLight ? 'text-text-secondary/60' : 'text-border-light/40'}`}>
                  Endless Love Outreach Ministry
                </p>
                <p className={`text-[8px] font-mono tracking-wider text-right -mt-0.5 ${isLight ? 'text-text-secondary/30' : 'text-border-light/25'}`}>
                  501(c)(3) · Richardson, TX
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
