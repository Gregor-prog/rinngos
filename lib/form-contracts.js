import {
  cacStatusOptions,
  cdpReadinessOptions,
  deliveryFormatOptions,
  readinessIndicatorOptions,
  selfRegulationMembershipOptions,
  thematicFocusOptions,
  tnaMembershipOptions,
  trainingNeedOptions,
} from './assessment-options.js';
import { lgas } from './data.js';

const LONG_TEXT_FIELDS = new Set(['message', 'details', 'readinessNotes', 'capacityGaps']);

const CHOICE_VALIDATIONS = {
  'feedback-submission': [
    ['category', ['GENERAL', 'PROGRAMME', 'MEMBERSHIP', 'SAFEGUARDING', 'WEBSITE'], 'Please choose a feedback category.'],
  ],
  'self-regulation-readiness': [
    ['membershipStatus', selfRegulationMembershipOptions, 'Please select whether you are a new, proposed or existing member.'],
    ['lga', lgas, 'Please select a valid Rivers State LGA.'],
    ['cacStatus', cacStatusOptions, 'Please select a valid CAC / legal status.'],
    ['hasBoard', readinessIndicatorOptions, 'Please indicate whether your organisation has an active board.'],
    ['hasConstitution', readinessIndicatorOptions, 'Please indicate whether your organisation has a written constitution or bylaws.'],
    ['hasSafeguarding', readinessIndicatorOptions, 'Please indicate whether your organisation has a safeguarding and ethics policy.'],
    ['hasFinancialControls', readinessIndicatorOptions, 'Please indicate whether your organisation has financial and reporting controls.'],
  ],
  'cdp-tna-survey': [
    ['lga', lgas, 'Please select a valid Rivers State LGA.'],
    ['membershipStatus', tnaMembershipOptions, 'Please select your RINNGOS membership status.'],
    ['cdpReadiness', cdpReadinessOptions, 'Please select your Community Development Planning readiness level.'],
    ['thematicFocus', thematicFocusOptions, 'Please select a primary thematic focus.'],
    ['topTrainingNeed', trainingNeedOptions, 'Please select your top priority training need for 2027.'],
    ['secondaryTrainingNeed', [...trainingNeedOptions, 'None'], 'Please select a valid secondary training need.'],
    ['deliveryFormat', deliveryFormatOptions, 'Please select a preferred training delivery format.'],
  ],
};

function buildContactSummary(title, entries, data) {
  const lines = [
    title,
    ...entries
      .filter(([key]) => data[key])
      .map(([key, label]) => `${label}: ${data[key]}`),
  ];
  return {
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    message: lines.join('\n'),
  };
}

export const formContracts = {
  'volunteer-registration': {
    endpoint: 'contact',
    prefix: 'VOL',
    sheetName: 'Volunteers',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'fullName', header: 'Full Name' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'affiliation', header: 'Affiliation' },
    ],
    fields: ['fullName', 'email', 'phone', 'affiliation'],
    required: ['fullName', 'email', 'phone', 'affiliation'],
  },
  'membership-registration': {
    endpoint: 'memberships',
    prefix: 'MEM',
    sheetName: 'Memberships',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'orgName', header: 'Organisation Name' },
      { key: 'acronym', header: 'Acronym' },
      { key: 'contactName', header: 'Contact Person' },
      { key: 'contactRole', header: 'Role / Designation' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'cac', header: 'CAC / Legal Status' },
      { key: 'lga', header: 'Primary Operating LGA' },
      { key: 'thematic', header: 'Thematic Focus Areas' },
      { key: 'address', header: 'Office Address' },
    ],
    fields: ['orgName', 'acronym', 'contactName', 'contactRole', 'email', 'phone', 'cac', 'lga', 'thematic', 'address'],
    required: ['orgName', 'contactName', 'contactRole', 'email', 'phone', 'cac', 'lga', 'thematic', 'address'],
  },
  'contact-form': {
    endpoint: 'contact',
    prefix: 'MSG',
    sheetName: 'Contact',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'fullName', header: 'Full Name' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'message', header: 'Message' },
    ],
    fields: ['fullName', 'email', 'phone', 'message'],
    required: ['fullName', 'email', 'message'],
  },
  'partnership-enquiry': {
    endpoint: 'partnerships',
    prefix: 'PAR',
    sheetName: 'Partnerships',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'orgName', header: 'Organisation Name' },
      { key: 'contactName', header: 'Contact Person' },
      { key: 'email', header: 'Email' },
      { key: 'partnerType', header: 'Partnership Type' },
      { key: 'details', header: 'Proposal / Details' },
    ],
    fields: ['orgName', 'contactName', 'email', 'partnerType', 'details'],
    required: ['orgName', 'contactName', 'email', 'partnerType'],
  },
  'feedback-submission': {
    endpoint: 'feedback',
    prefix: 'FDB',
    sheetName: 'Feedback',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'name', header: 'Name' },
      { key: 'contact', header: 'Contact' },
      { key: 'category', header: 'Category' },
      { key: 'message', header: 'Feedback Details' },
    ],
    fields: ['name', 'contact', 'category', 'message'],
    required: ['category', 'message'],
  },
  'sweep-academy-enrolment': {
    endpoint: 'academy/enrol',
    prefix: 'ACD',
    sheetName: 'Sweep Academy',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'fullName', header: 'Full Name' },
      { key: 'org', header: 'Organisation' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'trackName', header: 'Learning Track' },
    ],
    fields: ['fullName', 'org', 'email', 'phone', 'trackName'],
    required: ['fullName', 'org', 'email', 'phone', 'trackName'],
  },
  'coworking-booking': {
    endpoint: 'coworking/book',
    prefix: 'COW',
    sheetName: 'Co-Working',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'fullName', header: 'Full Name / Organisation' },
      { key: 'email', header: 'Email' },
      { key: 'date', header: 'Preferred Date' },
    ],
    fields: ['fullName', 'email', 'date'],
    required: ['fullName', 'email', 'date'],
  },
  'webinar-registration': {
    prefix: 'EVT',
    sheetName: 'Events & Webinars',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'fullName', header: 'Full Name' },
      { key: 'email', header: 'Email' },
      { key: 'eventId', header: 'Event ID' },
    ],
    fields: ['fullName', 'email', 'eventId'],
    required: ['fullName', 'email', 'eventId'],
  },
  'self-regulation-readiness': {
    endpoint: 'contact',
    prefix: 'SRR',
    sheetName: 'Self-Regulation Readiness',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'membershipStatus', header: 'Membership Status' },
      { key: 'orgName', header: 'Organisation / CBO Name' },
      { key: 'acronym', header: 'Acronym' },
      { key: 'fullName', header: 'Contact Person' },
      { key: 'contactRole', header: 'Role / Designation' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'lga', header: 'Primary Operating LGA' },
      { key: 'cacStatus', header: 'CAC / Legal Status' },
      { key: 'hasBoard', header: 'Active Board / Governance' },
      { key: 'hasConstitution', header: 'Written Constitution / Bylaws' },
      { key: 'hasSafeguarding', header: 'Safeguarding & Ethics Policy' },
      { key: 'hasFinancialControls', header: 'Financial & Reporting Controls' },
      { key: 'readinessNotes', header: 'Support Needs / Notes' },
    ],
    fields: [
      'membershipStatus',
      'orgName',
      'acronym',
      'fullName',
      'contactRole',
      'email',
      'phone',
      'lga',
      'cacStatus',
      'hasBoard',
      'hasConstitution',
      'hasSafeguarding',
      'hasFinancialControls',
      'readinessNotes',
    ],
    required: [
      'membershipStatus',
      'orgName',
      'fullName',
      'contactRole',
      'email',
      'phone',
      'lga',
      'cacStatus',
      'hasBoard',
      'hasConstitution',
      'hasSafeguarding',
      'hasFinancialControls',
    ],
  },
  'cdp-tna-survey': {
    endpoint: 'contact',
    prefix: 'TNA',
    sheetName: 'CDP & 2027 TNA',
    columns: [
      { key: 'submittedAt', header: 'Submitted At' },
      { key: 'reference', header: 'Reference' },
      { key: 'orgName', header: 'Organisation / CSO Name' },
      { key: 'fullName', header: 'Contact Person' },
      { key: 'contactRole', header: 'Role / Designation' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'lga', header: 'Primary Operating LGA' },
      { key: 'membershipStatus', header: 'Membership Status' },
      { key: 'cdpReadiness', header: 'CDP Readiness Level' },
      { key: 'thematicFocus', header: 'Primary Thematic Focus' },
      { key: 'topTrainingNeed', header: 'Top Priority Training Need (2027)' },
      { key: 'secondaryTrainingNeed', header: 'Secondary Training Need (2027)' },
      { key: 'deliveryFormat', header: 'Preferred Delivery Format' },
      { key: 'capacityGaps', header: 'Capacity Gaps / Expectations' },
    ],
    fields: [
      'orgName',
      'fullName',
      'contactRole',
      'email',
      'phone',
      'lga',
      'membershipStatus',
      'cdpReadiness',
      'thematicFocus',
      'topTrainingNeed',
      'secondaryTrainingNeed',
      'deliveryFormat',
      'capacityGaps',
    ],
    required: [
      'orgName',
      'fullName',
      'contactRole',
      'email',
      'phone',
      'lga',
      'membershipStatus',
      'cdpReadiness',
      'thematicFocus',
      'topTrainingNeed',
      'deliveryFormat',
    ],
  },
};

export function prepareSubmission(name, input) {
  const contract = Object.hasOwn(formContracts, name) ? formContracts[name] : null;
  if (!contract) throw new Error('Unknown form.');
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid submission.');
  let data = {};
  for (const field of contract.fields) {
    if (input[field] !== undefined && typeof input[field] !== 'string') throw new Error('Please check your form details.');
    if (typeof input[field] === 'string') data[field] = input[field].trim();
    if (data[field]?.length > (LONG_TEXT_FIELDS.has(field) ? 8000 : 1000)) throw new Error(`${field} is too long.`);
  }
  if (contract.required.some((key) => !data[key])) throw new Error('Please complete all required fields.');
  if (data.email) {
    data.email = data.email.toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error('Enter a valid email address.');
  }
  for (const [field, allowed, message] of CHOICE_VALIDATIONS[name] || []) {
    if (data[field] && !allowed.includes(data[field])) throw new Error(message);
  }
  if (name === 'coworking-booking') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error('Please choose a valid date.');
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    if (data.date < today) throw new Error('Please choose today or a future date.');
  }
  if (name === 'webinar-registration' && !/^[0-9a-f-]{36}$/i.test(data.eventId)) throw new Error('Please choose an available event.');

  const sheetData = { ...data };

  if (name === 'volunteer-registration') {
    data.message = 'Volunteer registration\nAffiliation: ' + data.affiliation;
    delete data.affiliation;
  } else if (name === 'self-regulation-readiness') {
    data = buildContactSummary(
      'RINNGOS CBO Self-Regulation Readiness Assessment',
      [
        ['membershipStatus', 'Membership Status'],
        ['orgName', 'Organisation'],
        ['acronym', 'Acronym'],
        ['contactRole', 'Role'],
        ['lga', 'LGA'],
        ['cacStatus', 'CAC / Legal Status'],
        ['hasBoard', 'Active Board'],
        ['hasConstitution', 'Written Constitution / Bylaws'],
        ['hasSafeguarding', 'Safeguarding & Ethics Policy'],
        ['hasFinancialControls', 'Financial & Reporting Controls'],
        ['readinessNotes', 'Support Needs / Notes'],
      ],
      data,
    );
  } else if (name === 'cdp-tna-survey') {
    data = buildContactSummary(
      'Community Development Planning Readiness & 2027 CSO TNA Survey',
      [
        ['orgName', 'Organisation / CSO'],
        ['contactRole', 'Role'],
        ['lga', 'LGA'],
        ['membershipStatus', 'Membership Status'],
        ['cdpReadiness', 'CDP Readiness'],
        ['thematicFocus', 'Thematic Focus'],
        ['topTrainingNeed', 'Top 2027 Training Need'],
        ['secondaryTrainingNeed', 'Secondary Training Need'],
        ['deliveryFormat', 'Preferred Delivery Format'],
        ['capacityGaps', 'Capacity Gaps / Expectations'],
      ],
      data,
    );
  }

  let endpoint = contract.endpoint;
  if (name === 'webinar-registration') {
    endpoint = `events/${data.eventId}/register`;
    delete data.eventId;
  }
  return {
    endpoint,
    data,
    prefix: contract.prefix,
    sheetName: contract.sheetName,
    columns: contract.columns,
    sheetData,
  };
}
