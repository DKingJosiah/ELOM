import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'motion/react'
import { createFileRoute } from '@tanstack/react-router'
import { submitContact } from '../lib/server/contact'
import { contact } from '../lib/content'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact — Endless Love Outreach Ministry' },
      {
        name: 'description',
        content:
          'Get in touch with Endless Love Outreach Ministry. Reach out for volunteering, donations, partnerships, counseling services, or general inquiries.',
      },
    ],
  }),
  component: Contact,
})

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  type: z.enum([
    'volunteer',
    'donation',
    'partnership',
    'general',
    'counseling',
    'mentoring',
  ]),
  message: z
    .string()
    .min(10, 'Please include a brief message (min. 10 characters)'),
})

type FormData = z.infer<typeof schema>

const types = [
  { value: 'general', label: 'General inquiry' },
  { value: 'volunteer', label: 'Volunteering' },
  { value: 'donation', label: 'Donation / Sponsorship' },
  { value: 'partnership', label: 'Corporate partnership' },
  { value: 'counseling', label: 'Counseling services' },
  { value: 'mentoring', label: 'Mentoring / Youth programs' },
] as const

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'general' },
  })

  const onSubmit = async (data: FormData) => {
    setSubmitError(null)
    try {
      await submitContact({ data })
      reset()
      setSubmitted(true)
    } catch {
      setSubmitError('Failed to send message. Please try again or call us directly.')
    }
  }

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2"
          >
            <h1
              className="display text-4xl md:text-5xl text-text"
              dangerouslySetInnerHTML={{ __html: contact.headline }}
            />
            <p
              className="text-base text-text-secondary mt-4 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: contact.subtitle }}
            />

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-light/50 flex items-center justify-center shrink-0 text-accent" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 4l6 4 6-4" />
                    <rect x="1" y="3" width="14" height="10" rx="1.5" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-text">
                    {contact.office.label}
                  </p>
                  <p className="text-sm text-text-secondary mt-0.5">
                    {contact.office.line1}
                    <br />
                    {contact.office.line2}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-light/50 flex items-center justify-center shrink-0 text-accent" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 11.5v2a1.5 1.5 0 01-1.5 1.5A12 12 0 011 3a1.5 1.5 0 011.5-1.5h2a1 1 0 011 .82l.5 2.5a1 1 0 01-.3.93L4.5 7.5a10 10 0 004 4l1.75-1.2a1 1 0 01.93-.3l2.5.5a1 1 0 01.82 1z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-text">Phone</p>
                  {contact.phone.map((phone: string, i: number) => (
                    <a
                      key={i}
                      href={`tel:+1${phone.replace(/[^\d]/g, '')}`}
                      className="focus-ring text-sm text-text-secondary hover:text-accent transition-colors block mt-0.5"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-light/50 flex items-center justify-center shrink-0 text-accent" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="14" height="10" rx="2" />
                    <path d="M1 5l7 4 7-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-text">
                    {contact.hours.label}
                  </p>
                  <p
                    className="text-sm text-text-secondary mt-0.5"
                    dangerouslySetInnerHTML={{
                      __html: `${contact.hours.line1}<br />${contact.hours.line2}`,
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="md:col-span-3"
          >
            {submitted ? (
              <div className="border hairline border-border rounded-2xl p-10 md:p-12 bg-surface text-center">
                <div className="w-14 h-14 rounded-full bg-accent-light/50 flex items-center justify-center mx-auto text-accent" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <path d="M22 4L12 14.01l-3-3" />
                  </svg>
                </div>
                <h2 className="display text-2xl text-text mt-6">Message sent</h2>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed max-w-sm mx-auto">
                  Thank you for reaching out. Someone from our team will get back to you within 1&ndash;2 business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="focus-ring mt-8 text-sm text-accent hover:text-accent-dark font-medium transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="border hairline border-border rounded-2xl p-8 md:p-10 bg-surface"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-text">
                    Full name
                  </label>
                  <input
                    {...register('name')}
                    placeholder="Jane Doe"
                    className="focus-ring w-full mt-1.5 border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all placeholder:text-text-secondary/40"
                  />
                  {errors.name && (
                    <p className="text-xs mt-1.5 text-red-500 flex items-center gap-1" role="alert">
                      <span className="w-1 h-1 rounded-full bg-red-500" />
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-text">
                    Email address
                  </label>
                  <input
                    {...register('email')}
                    placeholder="jane@example.com"
                    className="focus-ring w-full mt-1.5 border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all placeholder:text-text-secondary/40"
                  />
                  {errors.email && (
                    <p className="text-xs mt-1.5 text-red-500 flex items-center gap-1" role="alert">
                      <span className="w-1 h-1 rounded-full bg-red-500" />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label className="text-sm font-medium text-text">
                  Phone (optional)
                </label>
                <input
                  {...register('phone')}
                  placeholder="(123) 456-7890"
                  className="focus-ring w-full mt-1.5 border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all placeholder:text-text-secondary/40"
                />
              </div>

              <div className="mt-5">
                <label className="text-sm font-medium text-text">
                  I&apos;m interested in
                </label>
                <select
                  {...register('type')}
                  className="focus-ring w-full mt-1.5 border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all bg-white"
                >
                  {types.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label className="text-sm font-medium text-text">
                  Message
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  placeholder="Tell us how you'd like to connect..."
                  className="focus-ring w-full mt-1.5 border hairline border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all placeholder:text-text-secondary/40 resize-none"
                />
                {errors.message && (
                  <p className="text-xs mt-1.5 text-red-500 flex items-center gap-1" role="alert">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="focus-ring w-full mt-8 bg-text hover:bg-text/80 disabled:opacity-40 disabled:cursor-not-allowed text-white py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
              >
                <span className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1 7h12m0 0L9 3m4 4L9 11" />
                      </svg>
                    </>
                  )}
                </span>
              </button>

              {submitError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-red-500 text-center mt-4"
                  role="alert"
                >
                  {submitError}
                </motion.p>
              )}
            </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
