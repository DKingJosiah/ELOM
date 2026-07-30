import { describe, it, expect } from 'vitest'
import {
  homeSchema,
  aboutSchema,
  programsSchema,
  donateSchema,
  impactSchema,
  contactSchema,
} from '../src/lib/content-schemas'
import home from '../src/content/home.json'
import about from '../src/content/about.json'
import programs from '../src/content/programs.json'
import donate from '../src/content/donate.json'
import impact from '../src/content/impact.json'
import contact from '../src/content/contact.json'

describe('Content schemas', () => {
  it('validates home.json', () => {
    const result = homeSchema.safeParse(home)
    expect(result.success).toBe(true)
  })

  it('validates about.json', () => {
    const result = aboutSchema.safeParse(about)
    expect(result.success).toBe(true)
  })

  it('validates programs.json', () => {
    const result = programsSchema.safeParse(programs)
    expect(result.success).toBe(true)
  })

  it('validates donate.json', () => {
    const result = donateSchema.safeParse(donate)
    expect(result.success).toBe(true)
  })

  it('validates impact.json', () => {
    const result = impactSchema.safeParse(impact)
    expect(result.success).toBe(true)
  })

  it('validates contact.json', () => {
    const result = contactSchema.safeParse(contact)
    expect(result.success).toBe(true)
  })
})
