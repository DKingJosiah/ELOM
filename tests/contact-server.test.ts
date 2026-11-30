import { describe, it, expect, vi, beforeAll } from 'vitest'

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => {
    const fn = async () => {}
    return fn
  },
}))

const { contactSchema } = await import('../src/lib/content-schemas')

describe('contact schema', () => {
  it('accepts valid contact data', () => {
    const result = contactSchema.safeParse({
      headline: 'Contact Us',
      subtitle: 'Get in touch',
      office: { label: 'Office', line1: '123 St', line2: 'City, ST' },
      phone: ['(123) 456-7890'],
      hours: { label: 'Hours', line1: 'Mon-Fri', line2: '9-5' },
      social: [
        { platform: 'Facebook', url: 'https://facebook.com/test' },
      ],
    })
    expect(result.success).toBe(true)
  })

  it('rejects missing fields', () => {
    const result = contactSchema.safeParse({})
    expect(result.success).toBe(false)
  })
})
