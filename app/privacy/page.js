import Link from 'next/link';

export const metadata = { alternates: { canonical: '/privacy' }, title: 'Privacy Notice | RINNGOS', description: 'How website requests and personal information are handled.' };

export default function PrivacyPage() {
  return <main><section className="page-hero"><div className="container"><h1>Privacy Notice</h1></div></section><section className="section"><div className="container"><article className="card">
    <h2>Information You Submit</h2><p>Membership forms collect organisation and contact details. Event, Academy and co-working forms collect the details needed to handle your request. Contact and feedback forms collect your message and any contact details you choose to provide.</p>
    <h2>Purpose and Access</h2><p>RINNGOS uses these details to administer applications, respond to enquiries and coordinate requested services. Submitted personal information is available to authorized Secretariat administrators. The public member lookup is limited to approved organisation names, acronyms, operating LGA, thematic focus and membership status.</p>
    <h2>Feedback and Sensitive Information</h2><p>You may submit feedback without your name or contact details. Share only what is needed to understand your concern. For sensitive safeguarding matters, contact the Secretariat to request an appropriate reporting channel before sending detailed case information.</p>
    <h2>Storage and Follow-Up</h2><p>RINNGOS uses a restricted Google Sheets workbook to manage website submissions, including readiness assessments and training needs surveys. This website does not keep form backups in your browser. Keep the reference shown after receipt if you need to follow up. Clinic questions are used to retrieve general guidance; do not include confidential case details.</p>
    <h2>Questions, Corrections and Removal</h2><p>Contact the Secretariat to ask how your request is being handled, correct your details, or request removal of personal information. Include your reference and avoid resending sensitive information. Retention and any applicable recordkeeping requirements will be explained by the Secretariat.</p><Link href="/contact">Contact the Secretariat →</Link>
  </article></div></section></main>;
}
