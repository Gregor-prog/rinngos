import Link from 'next/link';
import ClinicAI from '@/components/ClinicAI';

export const metadata = { alternates: { canonical: '/clinic-ai' },
  title: 'RINNGOS Clinic | RINNGOS',
  description: 'First-line guidance assistant for common NGO and sub-national civil-society issues in Rivers State.'
};

export default function ClinicAIPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / RINNGOS Clinic
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            RINNGOS
          </span>
          <h1>RINNGOS Clinic</h1>
          <p>
            A curated guidance service for common NGO and civil-society questions, using Secretariat-maintained answers. It searches keywords and does not generate new advice.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice">
            RINNGOS Clinic provides general guidance and signposting. It does not replace professional legal, safeguarding, medical, financial or emergency advice. Do not enter confidential personal data, passwords, bank details or sensitive case information.
          </div>
          <ClinicAI />
        </div>
      </section>
    </main>
  );
}
