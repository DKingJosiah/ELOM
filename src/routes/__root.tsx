import { useEffect } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'
import { ErrorBoundary } from '../lib/error-boundary'
import { config } from '../lib/config'
import appCss from '../globals.css?url'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Endless Love Outreach Ministry',
  alternateName: 'ELOM',
  url: config.siteUrl,
  description:
    'Endless Love Outreach Ministry (ELOM) is a nonprofit, tax-exempt faith-based organization serving the body, spirit, and soul in the Dallas-Fort Worth community and beyond.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rm 3, 899 Arapaho Road',
    addressLocality: 'Richardson',
    addressRegion: 'Texas',
    postalCode: '75081',
    addressCountry: 'US',
  },
  telephone: ['(469) 235-3656', '(469) 734-3221'],
  taxID: 'EIN pending',
  areaServed: ['Dallas-Fort Worth', 'Texas', 'International'],
  knowsAbout: [
    'Youth mentoring',
    'Family counseling',
    'Scholarship programs',
    'Community outreach',
    'International missions',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Donation Options',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'General Donation',
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'USD',
          price: '25',
        },
      },
    ],
  },
}

const donationSchema = {
  '@context': 'https://schema.org',
  '@type': 'DonateAction',
  name: 'Donate to Endless Love Outreach Ministry',
  url: `${config.siteUrl}/donate`,
  agent: {
    '@type': 'Organization',
    name: 'Endless Love Outreach Ministry',
    url: config.siteUrl,
  },
  recipient: {
    '@type': 'Audience',
    name: 'Youth, families, and communities in need',
  },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Endless Love Outreach Ministry — Hope for Those in Need',
      },
      {
        name: 'description',
        content:
          'Endless Love Outreach Ministry (ELOM) is a nonprofit, tax-exempt faith-based organization serving the body, spirit, and soul in the Dallas-Fort Worth community and beyond.',
      },
      { name: 'og:title', content: 'Endless Love Outreach Ministry' },
      {
        name: 'og:description',
        content:
          'A nonprofit, tax-exempt faith-based organization serving the body, spirit, and soul in the Dallas-Fort Worth community and beyond.',
      },
      { name: 'og:type', content: 'website' },
      { name: 'og:url', content: config.siteUrl },
      { name: 'robots', content: 'index, follow' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
    ],
  }),
  component: RootLayout,
})

function RootLayout() {
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const stored = localStorage.getItem('theme')
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(donationSchema) }}
        />
        <script defer data-domain={config.plausibleDomain} src={config.plausibleSrc} />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-text antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-coral focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <ErrorBoundary>
          <main id="main-content" className="flex-1">
            <Outlet />
          </main>
        </ErrorBoundary>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
