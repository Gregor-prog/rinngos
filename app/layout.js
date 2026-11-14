import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const siteUrl = process.env.SITE_URL || 'https://www.rinngos.org';
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Rivers Network of NGOs',
  alternateName: 'RINNGOS',
  url: siteUrl,
  logo: `${siteUrl}/assets/img/rinngos-logo.png`,
  email: 'riversngonetwork@gmail.com',
  telephone: ['+2348033402265', '+2348134056222'],
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Rivers State',
    addressCountry: 'NG'
  },
  sameAs: [
    'https://www.facebook.com/Riversnetworkofngos',
    'https://x.com/RiversNgoNetwork',
    'https://linkedin.com/company/rinngos',
    'https://youtube.com/@rinngos'
  ]
};
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'RINNGOS',
  url: siteUrl,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteUrl}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
};

export const metadata = {
  title: 'Rivers Network of NGOs (RINNGOS)',
  description: 'Rivers Network of NGOs: stronger NGOs, greater impact and a better Rivers State.',
  metadataBase: new URL(process.env.SITE_URL || 'https://www.rinngos.org'),
  openGraph: { type: 'website', locale: 'en_NG', siteName: 'RINNGOS', title: 'Rivers Network of NGOs', description: 'People, partnerships and solutions for Rivers State.', images: [{ url: '/assets/img/rivers-bridge.jpg', alt: 'RINNGOS network artwork' }] },
  twitter: { card: 'summary_large_image' },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/assets/img/rinngos-logo.png'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(/</g, '\\u003c') }} />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
