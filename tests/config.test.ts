import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const originalEnv = { ...process.env }

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  process.env = { ...originalEnv }
})

describe('config', () => {
  it('uses defaults when env vars are not set', async () => {
    vi.unstubAllEnvs()

    const { config } = await import('../src/lib/config')
    expect(config.siteUrl).toBe('https://elom.org')
    expect(config.plausibleDomain).toBe('elom.org')
    expect(config.plausibleSrc).toBe('https://plausible.io/js/script.js')
  })

  it('reads VITE_STRIPE_PAYMENT_LINK from env', async () => {
    vi.stubEnv('VITE_STRIPE_PAYMENT_LINK', 'https://buy.stripe.com/test123')

    const { config } = await import('../src/lib/config')
    expect(config.stripePaymentLink).toBe('https://buy.stripe.com/test123')
  })

  it('throws when requireStripeLink gets a placeholder', async () => {
    vi.stubEnv('VITE_STRIPE_PAYMENT_LINK', '')

    const { requireStripeLink } = await import('../src/lib/config')
    expect(() => requireStripeLink()).toThrow('Stripe Payment Link not configured')
  })
})
