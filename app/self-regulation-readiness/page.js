import Link from 'next/link';
import { connection } from 'next/server';
import FormWrapper from '@/components/FormWrapper';
import {
  cacStatusOptions,
  readinessIndicatorOptions,
  selfRegulationMembershipOptions,
} from '@/lib/assessment-options';
import { lgas } from '@/lib/data';
import { isGoogleSheetsConfigured } from '@/lib/google-sheets';

export const metadata = {
  alternates: { canonical: '/self-regulation-readiness' },
  title: 'CBO Self-Regulation Readiness Assessment | RINNGOS',
  description: 'RINNGOS CBO Self-Regulation Readiness Assessment for new, proposed and existing member organisations in Rivers State.',
};

const READINESS_FIELDS = [
  { id: 'srrBoard', name: 'hasBoard', label: 'Active Board / Governance Structure *' },
  { id: 'srrConstitution', name: 'hasConstitution', label: 'Written Constitution or Bylaws *' },
  { id: 'srrSafeguarding', name: 'hasSafeguarding', label: 'Safeguarding & Ethics Policy *' },
  { id: 'srrFinancial', name: 'hasFinancialControls', label: 'Financial & Annual Reporting Controls *' },
];

export default async function SelfRegulationReadinessPage() {
  await connection();

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/membership">Membership</Link> / Self-Regulation Readiness
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Self-Regulation &amp; Governance
          </span>
          <h1>RINNGOS CBO Self-Regulation Readiness Assessment</h1>
          <p>
            Are you a new, proposed or existing member? Complete this assessment so the RINNGOS Self-Regulation Committee can evaluate governance readiness and tailor peer support.
          </p>
        </div>
      </section>

      <section id="assessment" className="section">
        <div className="container">
          <div className="section-title">
            <span>Readiness Form</span>
            <h2>Organisation Self-Regulation Profile</h2>
            <p>
              All fields marked with * are required. Not yet registered with RINNGOS? You can also review{' '}
              <Link href="/membership#register" style={{ color: 'var(--green)', textDecoration: 'underline' }}>
                membership registration
              </Link>.
            </p>
            <p>
              <Link href="/regulatory-policies#champions-training-needs-survey">Looking for the Self-Regulation Champions training needs survey?</Link>
            </p>
          </div>

          <FormWrapper name="self-regulation-readiness" acceptingResponses={isGoogleSheetsConfigured()}>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="srrMembership">Are you a new, proposed or existing member? *</label>
                <select id="srrMembership" name="membershipStatus" required defaultValue="">
                  <option value="" disabled>Select membership status</option>
                  {selfRegulationMembershipOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="srrOrgName">Organisation / CBO Name *</label>
                <input id="srrOrgName" name="orgName" autoComplete="organization" required placeholder="Full registered or operating name" />
              </div>
              <div className="field">
                <label htmlFor="srrAcronym">Acronym / Short Name</label>
                <input id="srrAcronym" name="acronym" placeholder="e.g. RSFI" />
              </div>

              <div className="field">
                <label htmlFor="srrFullName">Primary Contact Person *</label>
                <input id="srrFullName" name="fullName" autoComplete="name" required placeholder="Full Name" />
              </div>
              <div className="field">
                <label htmlFor="srrRole">Role / Designation *</label>
                <input id="srrRole" name="contactRole" required placeholder="e.g. Executive Director, Coordinator" />
              </div>

              <div className="field">
                <label htmlFor="srrEmail">Email Address *</label>
                <input id="srrEmail" type="email" name="email" autoComplete="email" spellCheck={false} required placeholder="info@yourdomain.org" />
              </div>
              <div className="field">
                <label htmlFor="srrPhone">Phone Number *</label>
                <input id="srrPhone" type="tel" name="phone" autoComplete="tel" required placeholder="+234…" />
              </div>

              <div className="field">
                <label htmlFor="srrLga">Primary Operating LGA *</label>
                <select id="srrLga" name="lga" required defaultValue="">
                  <option value="" disabled>Select an LGA</option>
                  {lgas.map((lga) => (
                    <option key={lga} value={lga}>{lga}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="srrCac">CAC / Legal Registration Status *</label>
                <select id="srrCac" name="cacStatus" required defaultValue="">
                  <option value="" disabled>Select legal status</option>
                  {cacStatusOptions.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              {READINESS_FIELDS.map((field) => (
                <div className="field" key={field.name}>
                  <label htmlFor={field.id}>{field.label}</label>
                  <select id={field.id} name={field.name} required defaultValue="">
                    <option value="" disabled>Select status</option>
                    {readinessIndicatorOptions.map((choice) => (
                      <option key={choice} value={choice}>{choice}</option>
                    ))}
                  </select>
                </div>
              ))}

              <div className="field full">
                <label htmlFor="srrNotes">Support Needs or Governance Notes</label>
                <textarea
                  id="srrNotes"
                  name="readinessNotes"
                  placeholder="Share specific self-regulation gaps, compliance questions, or support your CBO would value…"
                />
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <button type="submit" className="btn btn-green">
                Submit Readiness Assessment →
              </button>
            </div>
          </FormWrapper>
        </div>
      </section>
    </main>
  );
}
