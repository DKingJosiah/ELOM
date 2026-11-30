import { z } from 'zod'

export const homeSchema = z.object({
  hero: z.object({
    stat: z.string(),
    statLabel: z.string(),
    tagline: z.string(),
    description: z.string(),
  }),
  mission: z.object({
    headline: z.string(),
    body: z.string(),
  }),
  cta: z.object({
    headline: z.string(),
    body: z.string(),
  }),
  programs: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      impact: z.string(),
      image: z.string().url(),
    }),
  ),
})

export const aboutSchema = z.object({
  hero: z.object({
    headline: z.string(),
    paragraphs: z.array(z.string()),
  }),
  mission: z.object({
    statement: z.string(),
    body: z.array(z.string()),
  }),
  vision: z.object({
    headline: z.string(),
    subtitle: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    ),
  }),
  timeline: z.array(
    z.object({
      year: z.string(),
      event: z.string(),
    }),
  ),
  team: z.object({
    headline: z.string(),
    subtitle: z.string(),
    members: z.array(
      z.object({
        name: z.string(),
        role: z.string(),
        description: z.string(),
        image: z.string().url(),
      }),
    ),
  }),
  partners: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
    }),
  ),
})

export const programsSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    impact: z.string(),
    image: z.string().url(),
  }),
)

export const donateSchema = z.object({
  headline: z.string(),
  subtitle: z.string(),
  amounts: z.array(z.number()),
  stripePaymentLink: z.string().url().refine(
    (url) => url.startsWith('https://buy.stripe.com/'),
    { message: 'stripePaymentLink must be a valid Stripe Payment Link URL starting with https://buy.stripe.com/' },
  ),
  disclaimer: z.string(),
  otherWays: z.object({
    headline: z.string(),
    body: z.string(),
  }),
})

export const impactSchema = z.object({
  since: z.string(),
  ledger: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
    }),
  ),
})

export const contactSchema = z.object({
  headline: z.string(),
  subtitle: z.string(),
  office: z.object({
    label: z.string(),
    line1: z.string(),
    line2: z.string(),
  }),
  phone: z.array(z.string()),
  hours: z.object({
    label: z.string(),
    line1: z.string(),
    line2: z.string(),
  }),
  social: z.array(
    z.object({
      platform: z.string(),
      url: z.string().url(),
    }),
  ),
})
