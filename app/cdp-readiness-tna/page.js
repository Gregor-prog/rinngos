import Link from 'next/link';
import { connection } from 'next/server';
import FormWrapper from '@/components/FormWrapper';
import {
  cdpReadinessOptions,
  deliveryFormatOptions,
  thematicFocusOptions,
  tnaMembershipOptions,
  trainingNeedOptions,
} from '@/lib/assessment-options';
import { lgas } from '@/lib/data';
import { isGoogleSheetsConfigured } from '@/lib/google-sheets';

export const metadata = {
  alternates: { canonical: '/cdp-readiness-tna' },
  title: 'Community Development Planning Readiness & 2027 CSO TNA Survey | RINNGOS',
  description: 'Community Development Planning Readiness Form and 2027 Training Needs Assessment (TNA) Survey for CSOs in Rivers State.',
};

export default async function CdpReadinessTnaPage() {
  await connection();

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/community-plans">Community Plans</Link> / CDP Readiness &amp; 2027 TNA Survey
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            2027 Capacity Building Plan
          </span>
          <h1>Community Development Planning Readiness Form</h1>
          <p>
            Set to be a part of the deciding factors for our annual training and capacity building plan for 2027? Then fill the Training Needs Assessment (TNA) Survey for CSO.
          </p>
        </div>
      </section>

      <section id="survey" className="section">
        <div className="container">
          <div className="section-title">
            <span>2027 Training Needs Assessment (TNA) Survey for CSO</span>
            <h2>Share Your CDP Readiness &amp; 2027 Training Priorities</h2>
            <p>
              Responses directly inform RINNGOS and Sweep Academy priorities across all 23 Rivers State LGAs. Explore the{' '}
              <Link href="/community-plans" style={{ color: 'var(--green)', textDecoration: 'underline' }}>
                Community Development Plan Framework
              </Link>.
            </p>
          </div>

          <FormWrapper name="cdp-tna-survey" acceptingResponses={isGoogleSheetsConfigured()}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="tnaOrgName">Organisation / CSO Name *</label>
                <input id="tnaOrgName" name="orgName" autoComplete="organization" required placeholder="Organisation or CSO Name" />
              </div>
              <div className="field">
                <label htmlFor="tnaFullName">Contact Person *</label>
                <input id="tnaFullName" name="fullName" autoComplete="name" required placeholder="Full Name" />
              </div>

              <div className="field">
                <label htmlFor="tnaRole">Role / Designation *</label>
                <input id="tnaRole" name="contactRole" required placeholder="e.g. Programmes Lead, Executive Director" />
              </div>
              <div className="field">
                <label htmlFor="tnaEmail">Email Address *</label>
                <input id="tnaEmail" type="email" name="email" autoComplete="email" spellCheck={false} required placeholder="info@yourdomain.org" />
              </div>

              <div className="field">
                <label htmlFor="tnaPhone">Phone Number *</label>
                <input id="tnaPhone" type="tel" name="phone" autoComplete="tel" required placeholder="+234…" />
              </div>
              <div className="field">
                <label htmlFor="tnaLga">Primary Operating LGA *</label>
                <select id="tnaLga" name="lga" required defaultValue="">
                  <option value="" disabled>Select an LGA</option>
                  {lgas.map((lga) => (
                    <option key={lga} value={lga}>{lga}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="tnaMembership">RINNGOS Membership Status *</label>
                <select id="tnaMembership" name="membershipStatus" required defaultValue="">
                  <option value="" disabled>Select status</option>
                  {tnaMembershipOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="tnaCdpReadiness">Community Development Planning Readiness *</label>
                <select id="tnaCdpReadiness" name="cdpReadiness" required defaultValue="">
                  <option value="" disabled>Select CDP readiness stage</option>
                  {cdpReadinessOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="tnaThematic">Primary Thematic Focus *</label>
                <select id="tnaThematic" name="thematicFocus" required defaultValue="">
                  <option value="" disabled>Select thematic focus</option>
                  {thematicFocusOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="tnaDelivery">Preferred Training Delivery Format *</label>
                <select id="tnaDelivery" name="deliveryFormat" required defaultValue="">
                  <option value="" disabled>Select delivery format</option>
                  {deliveryFormatOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="tnaTopNeed">Top Priority Training Need for 2027 *</label>
                <select id="tnaTopNeed" name="topTrainingNeed" required defaultValue="">
                  <option value="" disabled>Select top priority training area</option>
                  {trainingNeedOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="tnaSecondaryNeed">Secondary Training Need for 2027</label>
                <select id="tnaSecondaryNeed" name="secondaryTrainingNeed" defaultValue="None">
                  <option value="None">None</option>
                  {trainingNeedOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="tnaGaps">Key Capacity Gaps &amp; 2027 Training Expectations</label>
                <textarea
                  id="tnaGaps"
                  name="capacityGaps"
                  placeholder="Describe community planning challenges, staff skill gaps, or practical topics you want prioritised in the 2027 training plan…"
                />
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <button type="submit" className="btn btn-green">
                Submit TNA Survey →
              </button>
            </div>
          </FormWrapper>
        </div>
      </section>
    </main>
  );
}
