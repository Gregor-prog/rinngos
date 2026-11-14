import Link from 'next/link';
import FormWrapper from '@/components/FormWrapper';

export const metadata = {
  title: 'Volunteer With RINNGOS | RINNGOS',
  description: 'Register your interest to volunteer with Rivers Network of NGOs (RINNGOS).',
  alternates: {
    canonical: '/volunteers',
  },
};

export default function VolunteersPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / Volunteer
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Volunteer Registration
          </span>
          <h1>Volunteer With RINNGOS</h1>
          <p>
            Share your contact details and affiliation so the Secretariat can follow up on volunteer opportunities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FormWrapper name="volunteer-registration">
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="volFullName">Full Name *</label>
                <input id="volFullName" name="fullName" autoComplete="name" required placeholder="Full Name" />
              </div>

              <div className="field full">
                <label htmlFor="volEmail">Email Address *</label>
                <input id="volEmail" type="email" name="email" autoComplete="email" spellCheck={false} required placeholder="email@domain.org" />
              </div>

              <div className="field full">
                <label htmlFor="volPhone">Phone Number *</label>
                <input id="volPhone" type="tel" name="phone" autoComplete="tel" required placeholder="+234..." />
              </div>

              <div className="field full">
                <label htmlFor="volAffiliation">Affiliation *</label>
                <input id="volAffiliation" name="affiliation" required placeholder="Organisation, school, group or independent" />
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <button type="submit" className="btn btn-green">Submit Volunteer Form -&gt;</button>
            </div>
          </FormWrapper>
        </div>
      </section>
    </main>
  );
}
