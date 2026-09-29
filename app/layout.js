import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const siteUrl = 'https://www.rinngos.org';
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
    target: `${siteUrl}/resources?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Rivers Network of NGOs (RINNGOS)',
  description: 'Rivers Network of NGOs: stronger NGOs, greater impact and a better Rivers State.',
  openGraph: {
    type: 'website',
    siteName: 'RINNGOS',
    title: 'Rivers Network of NGOs (RINNGOS)',
    description: 'Rivers Network of NGOs: stronger NGOs, greater impact and a better Rivers State.',
    url: '/',
    images: [
      {
        url: '/assets/img/rinngos-logo.png',
        width: 512,
        height: 512,
        alt: 'RINNGOS logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rivers Network of NGOs (RINNGOS)',
    description: 'Rivers Network of NGOs: stronger NGOs, greater impact and a better Rivers State.',
    images: ['/assets/img/rinngos-logo.png']
  },
  icons: {
    icon: '/assets/img/rinngos-logo.png',
    apple: '/assets/img/rinngos-logo.png'
  },
  manifest: '/manifest.webmanifest'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(/</g, '\\u003c'),
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
