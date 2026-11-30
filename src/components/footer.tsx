import { Link } from '@tanstack/react-router'
import { contact } from '../lib/content'

const socialIcons: Record<string, React.ReactNode> = {
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
    </svg>
  ),
  Twitter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M4 4l6.5 7.5L4 20h2l5.5-6 4.5 6h5l-7-8.5L20 4h-2l-5 5.5L9 4H4z" />
    </svg>
  ),
}

export function Footer() {
  return (
    <footer className="border-t hairline border-border bg-surface-secondary">
      <div className="container-main py-16 md:py-20">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-coral" />
              <span className="display text-lg font-medium">ELOM</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Endless Love Outreach Ministry — serving the body, spirit, and
              soul, one life at a time.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <h4 className="text-xs font-semibold text-text uppercase tracking-widest mb-4">
                Pages
              </h4>
              <ul className="flex flex-col gap-2.5">
                {[
                  { label: 'Programs', href: '/programs' },
                  { label: 'About', href: '/about' },
                  { label: 'Contact', href: '/contact' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className="focus-ring text-sm text-text-secondary hover:text-text transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text uppercase tracking-widest mb-4">
                Support
              </h4>
              <ul className="flex flex-col gap-2.5">
                {[
                  { label: 'Donate', href: '/donate' },
                  { label: 'Volunteer', href: '/contact' },
                ].map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="focus-ring text-sm text-text-secondary hover:text-text transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text uppercase tracking-widest mb-4">
                Contact
              </h4>
              <address className="not-italic text-sm text-text-secondary leading-relaxed">
                Rm 3, 899 Arapaho Road
                <br />
                Richardson, Texas 75081
                <br />
                <a
                  href="tel:+14692353656"
                  className="focus-ring hover:text-text transition-colors"
                >
                  (469) 235-3656
                </a>
                <br />
                <a
                  href="tel:+14697343221"
                  className="focus-ring hover:text-text transition-colors"
                >
                  (469) 734-3221
                </a>
              </address>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text uppercase tracking-widest mb-4">
                Follow
              </h4>
              <div className="flex gap-2.5">
                {contact.social.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring w-9 h-9 rounded-lg border hairline border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/30 transition-all"
                    aria-label={s.platform}
                  >
                    {socialIcons[s.platform] ?? (
                      <span className="text-[10px] font-semibold">{s.platform[0]}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t hairline border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-text-secondary">
          <p>
            &copy; {new Date().getFullYear()} Endless Love Outreach Ministry. A
            501(c)(3) tax-exempt organization.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="focus-ring hover:text-text transition-colors">
              Privacy
            </Link>
            <Link to="#" className="focus-ring hover:text-text transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
