import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Rivers Network of NGOs (RINNGOS)',
  description: 'Rivers Network of NGOs: stronger NGOs, greater impact and a better Rivers State.',
  metadataBase: new URL(process.env.SITE_URL || 'https://www.rinngos.org'),
  openGraph: { type: 'website', locale: 'en_NG', siteName: 'RINNGOS', title: 'Rivers Network of NGOs', description: 'People, partnerships and solutions for Rivers State.', images: [{ url: '/assets/img/rivers-bridge.jpg', alt: 'RINNGOS network artwork' }] },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/assets/img/rinngos-logo.png'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
