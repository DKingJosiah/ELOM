import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="border-t hairline border-border bg-surface-secondary">
      <div className="container-main py-16 md:py-20">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="display text-lg font-medium">ELOM</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Endless Love Outreach Ministry — serving the body, spirit, and
              soul, one life at a time.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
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
            <div className="col-span-2 md:col-span-1">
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
