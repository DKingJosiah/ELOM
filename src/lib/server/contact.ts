import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  type: z.enum([
    'volunteer',
    'donation',
    'partnership',
    'general',
    'counseling',
    'mentoring',
  ]),
  message: z.string().min(10),
})

export type ContactSubmission = z.infer<typeof contactSchema>

export const submitContact = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    const result = contactSchema.safeParse(data)
    if (!result.success) {
      throw new Error(result.error.errors.map((e) => e.message).join(', '))
    }
    return result.data
  })
  .handler(async ({ data }) => {
    console.log('[Contact Submission]', JSON.stringify(data, null, 2))

    return { success: true }
  })
