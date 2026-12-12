import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { formContracts, prepareSubmission } from '../../lib/form-contracts.js';
import { navigation } from '../../lib/navigation.js';
import { splitEvents } from '../../lib/events.js';
import { isWebsiteRequest } from '../../lib/request-origin.js';

test('origin validation accepts the routed website host and rejects unrelated origins', () => {
  const website = new Request('http://localhost:3005/api/forms/contact-form', { headers: { host: '127.0.0.1:3005', origin: 'http://127.0.0.1:3005' } });
  assert.ok(isWebsiteRequest(website));
  const unrelated = new Request(website.url, { headers: { host: '127.0.0.1:3005', origin: 'https://other.example' } });
  assert.equal(isWebsiteRequest(unrelated), false);
});

test('contact contract normalizes email and never forwards injected privileges', () => {
  const submission = prepareSubmission('contact-form', { fullName: ' Visitor ', email: 'VISITOR@EXAMPLE.ORG ', message: ' Hello ', role: 'SUPER_ADMIN' });
  assert.deepEqual(submission.data, { fullName: 'Visitor', email: 'visitor@example.org', message: 'Hello' });
  assert.equal(submission.endpoint, 'contact');
});
test('volunteer requests preserve affiliation in the Secretariat contact workflow', () => {
  const submission = prepareSubmission('volunteer-registration', { fullName: 'Volunteer', email: 'volunteer@example.org', phone: '+2348000000000', affiliation: 'Community group' });
  assert.equal(submission.endpoint, 'contact');
  assert.equal(submission.prefix, 'VOL');
  assert.equal(submission.data.message, 'Volunteer registration\nAffiliation: Community group');
  assert.ok(!Object.hasOwn(submission.data, 'affiliation'));
});
test('unknown, prototype and incomplete submissions are rejected', () => {
  for (const name of ['unknown', '__proto__', 'constructor']) assert.throws(() => prepareSubmission(name, {}));
  assert.throws(() => prepareSubmission('membership-registration', { orgName: 'Example' }), /required/);
  assert.throws(() => prepareSubmission('contact-form', { fullName: 'A', email: 'invalid', message: 'Hi' }), /email/);
});
test('feedback categories match the backend enum', () => {
  assert.equal(prepareSubmission('feedback-submission', { category: 'SAFEGUARDING', message: 'A concern' }).data.category, 'SAFEGUARDING');
  assert.throws(() => prepareSubmission('feedback-submission', { category: 'Safeguarding / Grievance', message: 'A concern' }));
});
test('webinar registration targets the selected event and excludes eventId from its body', () => {
  const id = '00000000-0000-4000-8000-000000000001';
  const submission = prepareSubmission('webinar-registration', { eventId: id, email: 'v@example.org', fullName: 'Visitor' });
  assert.equal(submission.endpoint, 'events/' + id + '/register');
  assert.ok(!Object.hasOwn(submission.data, 'eventId'));
  assert.throws(() => prepareSubmission('webinar-registration', { eventId: '../../auth', email: 'v@example.org', fullName: 'Visitor' }));
});
test('past booking dates and oversized messages are rejected', () => {
  assert.throws(() => prepareSubmission('coworking-booking', { date: '2000-01-01', fullName: 'Visitor', email: 'v@example.org' }));
  assert.throws(() => prepareSubmission('contact-form', { fullName: 'Visitor', email: 'v@example.org', message: 'x'.repeat(8001) }));
});
test('past and invalid dates never appear as upcoming', () => {
  const events = [{ id: 'past', title: 'Past', date: '2026-01-01T10:00:00Z' }, { id: 'next', title: 'Next', date: '2026-12-01T10:00:00Z' }, { id: 'bad', title: 'Bad', date: 'invalid' }];
  const result = splitEvents(events, new Date('2026-11-14T00:00:00Z'));
  assert.deepEqual(result.upcoming.map(e => e.id), ['next']);
  assert.deepEqual(result.past.map(e => e.id), ['past']);
});
test('all navigation pages and anchors exist', () => {
  assert.equal(navigation.length, 6);
  for (const group of navigation) for (const link of group.children) {
    const [route, anchor] = link.href.split('#');
    const file = path.join('app', route, 'page.js');
    assert.ok(fs.existsSync(file), link.href + ' has no page');
    if (anchor) assert.ok(fs.readFileSync(file, 'utf8').includes('id="' + anchor + '"'), link.href + ' has no anchor');
  }
});
test('all website forms map to distinct worksheets with required columns and clean sheetData', () => {
  const expectedTabs = {
    'volunteer-registration': 'Volunteers',
    'membership-registration': 'Memberships',
    'contact-form': 'Contact',
    'partnership-enquiry': 'Partnerships',
    'feedback-submission': 'Feedback',
    'sweep-academy-enrolment': 'Sweep Academy',
    'coworking-booking': 'Co-Working',
    'webinar-registration': 'Events & Webinars',
    'self-regulation-readiness': 'Self-Regulation Readiness',
    'cdp-tna-survey': 'CDP & 2027 TNA',
  };
  const names = Object.keys(formContracts);
  assert.deepEqual(Object.fromEntries(names.map((name) => [name, formContracts[name].sheetName])), expectedTabs);
  const sheetNames = new Set();
  for (const name of names) {
    const contract = formContracts[name];
    assert.ok(contract.sheetName && !sheetNames.has(contract.sheetName), `${name} must have a unique sheetName`);
    sheetNames.add(contract.sheetName);
    const keys = contract.columns.map((c) => c.key);
    assert.equal(keys[0], 'submittedAt');
    assert.equal(keys[1], 'reference');
    for (const field of contract.fields) {
      assert.ok(keys.includes(field), `${name} worksheet columns must include ${field}`);
    }
  }
  const vol = prepareSubmission('volunteer-registration', { fullName: 'Volunteer', email: 'v@example.org', phone: '+2348000000000', affiliation: 'Community group' });
  assert.equal(vol.sheetName, 'Volunteers');
  assert.equal(vol.sheetData.affiliation, 'Community group');

  const id = '00000000-0000-4000-8000-000000000001';
  const evt = prepareSubmission('webinar-registration', { eventId: id, email: 'v@example.org', fullName: 'Visitor' });
  assert.equal(evt.sheetName, 'Events & Webinars');
  assert.equal(evt.sheetData.eventId, id);
});
test('self-regulation readiness and CDP/TNA surveys validate choices and build clean sheetData and contact summaries', () => {
  const srr = prepareSubmission('self-regulation-readiness', {
    membershipStatus: 'Proposed Member',
    orgName: 'Rivers Community Action',
    acronym: 'RCA',
    fullName: 'Grace Amadi',
    contactRole: 'Executive Director',
    email: 'GRACE@EXAMPLE.ORG',
    phone: '+2348030000000',
    lga: 'Port Harcourt',
    cacStatus: 'Registered - Incorporated Trustees',
    hasBoard: 'Yes',
    hasConstitution: 'Yes',
    hasSafeguarding: 'In Progress',
    hasFinancialControls: 'Yes',
    readinessNotes: 'Need safeguarding policy template.',
  });
  assert.equal(srr.prefix, 'SRR');
  assert.equal(srr.sheetName, 'Self-Regulation Readiness');
  assert.equal(srr.endpoint, 'contact');
  assert.equal(srr.sheetData.email, 'grace@example.org');
  assert.equal(srr.sheetData.membershipStatus, 'Proposed Member');
  assert.match(srr.data.message, /Membership Status: Proposed Member/);
  assert.throws(() => prepareSubmission('self-regulation-readiness', {
    membershipStatus: 'Invalid',
    orgName: 'RCA',
    fullName: 'Grace Amadi',
    contactRole: 'ED',
    email: 'grace@example.org',
    phone: '+2348030000000',
    lga: 'Port Harcourt',
    cacStatus: 'Registered - Incorporated Trustees',
    hasBoard: 'Yes',
    hasConstitution: 'Yes',
    hasSafeguarding: 'Yes',
    hasFinancialControls: 'Yes',
  }), /new, proposed or existing member/);

  const tna = prepareSubmission('cdp-tna-survey', {
    orgName: 'Delta Youth Initiative',
    fullName: 'Boma Tamuno',
    contactRole: 'Programmes Lead',
    email: 'BOMA@EXAMPLE.ORG',
    phone: '+2348050000000',
    lga: 'Obio/Akpor',
    membershipStatus: 'Existing Member',
    cdpReadiness: 'In progress (drafting community priorities)',
    thematicFocus: 'Governance & Accountability',
    topTrainingNeed: 'Participatory Community Development Planning (CDP)',
    secondaryTrainingNeed: 'Monitoring, Evaluation, Accountability & Learning (MEAL)',
    deliveryFormat: 'In-person workshop (Port Harcourt)',
    capacityGaps: 'Field facilitation tools for wards.',
  });
  assert.equal(tna.prefix, 'TNA');
  assert.equal(tna.sheetName, 'CDP & 2027 TNA');
  assert.equal(tna.endpoint, 'contact');
  assert.equal(tna.sheetData.email, 'boma@example.org');
  assert.equal(tna.sheetData.topTrainingNeed, 'Participatory Community Development Planning (CDP)');
  assert.match(tna.data.message, /Top 2027 Training Need: Participatory Community Development Planning \(CDP\)/);
  assert.throws(() => prepareSubmission('cdp-tna-survey', {
    orgName: 'DYI',
    fullName: 'Boma Tamuno',
    contactRole: 'Lead',
    email: 'boma@example.org',
    phone: '+2348050000000',
    lga: 'Unknown LGA',
    membershipStatus: 'Existing Member',
    cdpReadiness: 'Not yet started',
    thematicFocus: 'Governance & Accountability',
    topTrainingNeed: 'Participatory Community Development Planning (CDP)',
    deliveryFormat: 'Live online webinar',
  }), /LGA/);
});
