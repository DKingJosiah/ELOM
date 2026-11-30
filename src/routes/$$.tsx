import { Link, createFileRoute } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { springGentle } from '../lib/animations'

export const Route = createFileRoute('/$$')({
  head: () => ({
    meta: [
      { title: 'Page Not Found — Endless Love Outreach Ministry' },
      {
        name: 'description',
        content:
          'The page you are looking for does not exist. Please check the URL or return to the homepage.',
      },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  component: NotFound,
})

function NotFound() {
  return (
    <div className="flex min-h-[80dvh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springGentle}
        className="text-center max-w-md px-6"
      >
        <span className="display text-8xl text-accent/30">404</span>
        <h1 className="display text-3xl text-text mt-2">Page not found</h1>
        <p className="text-sm text-text-secondary mt-4 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <Link
            to="/"
            className="focus-ring inline-flex items-center gap-2 bg-coral text-white hover:bg-coral-hover px-6 py-3 rounded-xl text-sm font-medium transition-all"
          >
            Go home
          </Link>
          <Link
            to="/contact"
            className="focus-ring inline-flex items-center gap-2 border hairline border-border px-6 py-3 rounded-xl text-sm font-medium text-text hover:bg-surface-secondary transition-all"
          >
            Contact us
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
