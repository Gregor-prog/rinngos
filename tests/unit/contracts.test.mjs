import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { prepareSubmission } from '../../lib/form-contracts.js';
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
