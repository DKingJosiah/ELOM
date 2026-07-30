export const config = {
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://elom.org',
  plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN ?? 'elom.org',
  plausibleSrc: import.meta.env.VITE_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.js',
  stripePaymentLink: import.meta.env.VITE_STRIPE_PAYMENT_LINK ?? '',
} as const

export function requireStripeLink(): string {
  if (!config.stripePaymentLink || config.stripePaymentLink === 'https://buy.stripe.com/REPLACE_ME') {
    throw new Error(
      'Stripe Payment Link not configured. Set VITE_STRIPE_PAYMENT_LINK in .env',
    )
  }
  return config.stripePaymentLink
}
