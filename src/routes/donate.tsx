import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { springGentle, fadeIn } from '../lib/animations'
import { donate, impact } from '../lib/content'
import { config } from '../lib/config'

export const Route = createFileRoute('/donate')({
  head: () => ({
    meta: [
      { title: 'Donate — Endless Love Outreach Ministry' },
      {
        name: 'description',
        content:
          'Support Endless Love Outreach Ministry with a tax-deductible donation. Your gift funds mentoring, counseling, scholarships, and community outreach programs.',
      },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    utm_source: typeof search.utm_source === 'string' ? search.utm_source : undefined,
    utm_campaign: typeof search.utm_campaign === 'string' ? search.utm_campaign : undefined,
  }),
  component: Donate,
})

const amounts = donate.amounts
const totalImpact = impact.ledger

function useStripeUrl(amountInCents: number, utm?: { source?: string; campaign?: string }) {
  return useCallback(() => {
    const link = config.stripePaymentLink
    if (!link || link === 'https://buy.stripe.com/REPLACE_ME') {
      throw new Error('Payment link not configured. Please contact the site administrator.')
    }
    const url = new URL(link)
    if (amountInCents > 0) {
      url.searchParams.set('prefilled_amount', String(amountInCents))
    }
    if (utm?.source) url.searchParams.set('utm_source', utm.source)
    if (utm?.campaign) url.searchParams.set('utm_campaign', utm.campaign)
    return url.href
  }, [amountInCents, utm])
}

function Donate() {
  const [selected, setSelected] = useState(50)
  const [custom, setCustom] = useState('')
  const [redirecting, setRedirecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const search = useSearch({ from: Route.id })

  const displayAmount = custom || String(selected)
  const amountInCents = (parseInt(custom || String(selected)) || 0) * 100
  const getUrl = useStripeUrl(amountInCents, {
    source: search.utm_source,
    campaign: search.utm_campaign,
  })

  const handleDonate = () => {
    setError(null)
    setRedirecting(true)
    try {
      const url = getUrl()
      window.location.href = url
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setRedirecting(false)
    }
  }

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="container-main max-w-lg mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={springGentle}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Support
          </span>
          <h1 className="display text-4xl md:text-5xl text-text mt-4">
            {donate.headline}
          </h1>
          <p className="text-base text-text-secondary mt-3 leading-relaxed">
            {donate.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ ...springGentle, delay: 0.1 }}
          className="mt-12 border hairline border-border rounded-2xl p-8 bg-surface"
        >
          <div>
            <label className="text-sm font-medium text-text">
              Choose an amount
            </label>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {amounts.map((a: number) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setSelected(a)
                    setCustom('')
                    setError(null)
                  }}
                  className={`focus-ring py-3 rounded-xl text-sm font-medium transition-all active:scale-[0.97] ${
                    selected === a && !custom
                      ? 'bg-coral text-white'
                      : 'bg-surface-secondary text-text-secondary hover:bg-surface-tertiary'
                  }`}
                >
                  ${a}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <input
                type="number"
                placeholder="Custom amount"
                value={custom}
                onChange={(e) => {
                  setCustom(e.target.value)
                  setSelected(0)
                  setError(null)
                }}
                className="focus-ring w-full border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 placeholder:text-text-secondary/50"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="mt-6 p-4 bg-surface-secondary rounded-xl"
          >
            <p className="text-xs text-text-secondary leading-relaxed">
              <span className="font-medium text-text">Your ${displayAmount} gift</span> supports
              mentoring, counseling, and community programs.{' '}
              {totalImpact[0] && (
                <>Since 2010, we've mentored <span className="font-medium text-accent">{totalImpact[0].value}</span>.</>
              )}
            </p>
          </motion.div>

          <button
            type="button"
            onClick={handleDonate}
            disabled={redirecting}
            className="focus-ring w-full mt-6 bg-coral hover:bg-coral-hover disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
            aria-label={`Donate ${displayAmount} dollars`}
          >
            <AnimatePresence mode="wait">
              {redirecting ? (
                <motion.span
                  key="redirecting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2"
                >
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
                  </svg>
                  Redirecting to secure checkout...
                </motion.span>
              ) : (
                <motion.span
                  key="donate"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Donate ${displayAmount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 text-center mt-4"
              role="alert"
            >
              {error}
            </motion.p>
          )}

          <div className="mt-6 flex items-center justify-center gap-4 text-text-secondary">
            <div className="flex items-center gap-1.5" aria-label="Secure connection">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <span className="text-[11px]">256-bit SSL</span>
            </div>
            <div className="flex items-center gap-1.5" aria-label="Tax deductible">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
              <span className="text-[11px]">Tax-deductible</span>
            </div>
            <div className="flex items-center gap-1.5" aria-label="Powered by Stripe">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" />
              </svg>
              <span className="text-[11px]">Stripe</span>
            </div>
          </div>

          <p className="text-xs text-text-secondary text-center mt-4 leading-relaxed">
            {donate.disclaimer}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ ...springGentle, delay: 0.2 }}
          className="mt-8 p-6 border hairline border-border rounded-xl bg-surface-secondary"
        >
          <h3 className="text-sm font-semibold text-text">
            {donate.otherWays.headline}
          </h3>
          <p className="text-sm text-text-secondary mt-2 leading-relaxed">
            {donate.otherWays.body}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
