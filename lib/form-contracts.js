export const formContracts = {
  'volunteer-registration': { endpoint: 'contact', prefix: 'VOL', fields: ['fullName', 'email', 'phone', 'affiliation'], required: ['fullName', 'email', 'phone', 'affiliation'] },
  'membership-registration': { endpoint: 'memberships', prefix: 'MEM', fields: ['orgName', 'acronym', 'contactName', 'contactRole', 'email', 'phone', 'cac', 'lga', 'thematic', 'address'], required: ['orgName', 'contactName', 'contactRole', 'email', 'phone', 'cac', 'lga', 'thematic', 'address'] },
  'contact-form': { endpoint: 'contact', prefix: 'MSG', fields: ['fullName', 'email', 'phone', 'message'], required: ['fullName', 'email', 'message'] },
  'partnership-enquiry': { endpoint: 'partnerships', prefix: 'PAR', fields: ['orgName', 'contactName', 'email', 'partnerType', 'details'], required: ['orgName', 'contactName', 'email', 'partnerType'] },
  'feedback-submission': { endpoint: 'feedback', prefix: 'FDB', fields: ['name', 'contact', 'category', 'message'], required: ['category', 'message'] },
  'sweep-academy-enrolment': { endpoint: 'academy/enrol', prefix: 'ACD', fields: ['fullName', 'org', 'email', 'phone', 'trackName'], required: ['fullName', 'org', 'email', 'phone', 'trackName'] },
  'coworking-booking': { endpoint: 'coworking/book', prefix: 'COW', fields: ['fullName', 'email', 'date'], required: ['fullName', 'email', 'date'] },
  'webinar-registration': { prefix: 'EVT', fields: ['fullName', 'email', 'eventId'], required: ['fullName', 'email', 'eventId'] },
};

export function prepareSubmission(name, input) {
  const contract = Object.hasOwn(formContracts, name) ? formContracts[name] : null;
  if (!contract) throw new Error('Unknown form.');
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid submission.');
  const data = {};
  for (const field of contract.fields) {
    if (input[field] !== undefined && typeof input[field] !== 'string') throw new Error('Please check your form details.');
    if (typeof input[field] === 'string') data[field] = input[field].trim();
    if (data[field]?.length > (field === 'message' || field === 'details' ? 8000 : 1000)) throw new Error(`${field} is too long.`);
  }
  if (contract.required.some((key) => !data[key])) throw new Error('Please complete all required fields.');
  if (data.email) {
    data.email = data.email.toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error('Enter a valid email address.');
  }
  if (name === 'volunteer-registration') {
    data.message = 'Volunteer registration\nAffiliation: ' + data.affiliation;
    delete data.affiliation;
  }
  let endpoint = contract.endpoint;
  if (name === 'webinar-registration') {
    if (!/^[0-9a-f-]{36}$/i.test(data.eventId)) throw new Error('Please choose an available event.');
    endpoint = `events/${data.eventId}/register`;
    delete data.eventId;
  }
  if (name === 'feedback-submission' && !['GENERAL', 'PROGRAMME', 'MEMBERSHIP', 'SAFEGUARDING', 'WEBSITE'].includes(data.category)) throw new Error('Please choose a feedback category.');
  if (name === 'coworking-booking') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error('Please choose a valid date.');
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    if (data.date < today) throw new Error('Please choose today or a future date.');
  }
  return { endpoint, data, prefix: contract.prefix };
}
