import Link from 'next/link';
import FormWrapper from '@/components/FormWrapper';
import { facebookProfileUrl, linkedinProfileUrl, secretariatEmail } from '@/lib/site-links';

export const metadata = { alternates: { canonical: '/contact' },
  title: 'Contact Us | RINNGOS',
  description: 'Get in touch with Rivers Network of NGOs (RINNGOS) Secretariat in Port Harcourt, Rivers State.',
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / Contact Us
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Get In Touch
          </span>
          <h1>Contact RINNGOS Secretariat</h1>
          <p>Contact the Secretariat about membership, revalidation, partnerships or events.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <div className="card" id="revalidation">
                <span className="badge">Secretariat Contact</span>
                <h3>Rivers Network of NGOs</h3>
                <p>
                  <strong>Address:</strong> Port Harcourt, Rivers State, Nigeria<br />
                  <strong>Phone:</strong> <a href="tel:+2348033402265" style={{ color: 'var(--green)' }}>+234 803 340 2265</a><br />
                  <strong>Email:</strong> <a href={`mailto:${secretariatEmail}`} style={{ color: 'var(--green)' }}>{secretariatEmail}</a><br />
                  <strong>Website:</strong> <a href="https://www.rinngos.org" target="_blank" rel="noopener noreferrer">www.rinngos.org</a>
                </p>
                <h3 id="social-media">Social media</h3>
                <ul className="reference-list">
                  <li><a href={facebookProfileUrl} target="_blank" rel="noopener noreferrer">Rinngos Rivers on Facebook</a></li>
                  <li><a href={linkedinProfileUrl} target="_blank" rel="noopener noreferrer">Rivers Network of NGOs on LinkedIn</a></li>
                </ul>
              </div>
            </div>

            <div>
              <FormWrapper name="contact-form">
                <div className="form-grid">
                  <div className="field full">
                    <label htmlFor="cntName">Full Name *</label>
                    <input id="cntName" name="fullName" required placeholder="Full Name" />
                  </div>
                  <div className="field full">
                    <label htmlFor="cntEmail">Email Address *</label>
                    <input id="cntEmail" type="email" name="email" autoComplete="email" spellCheck={false} required placeholder="email@domain.org" />
                  </div>
                  <div className="field full">
                    <label htmlFor="cntPhone">Phone Number</label>
                    <input id="cntPhone" type="tel" name="phone" placeholder="+234..." />
                  </div>
                  <div className="field full">
                    <label htmlFor="cntMessage">Message *</label>
                    <textarea id="cntMessage" name="message" required placeholder="Your message..." />
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <button type="submit" className="btn btn-green">Send Message →</button>
                </div>
              </FormWrapper>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
