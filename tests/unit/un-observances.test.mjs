import assert from 'node:assert/strict';
import test from 'node:test';
import { getUnObservancesEdition } from '../../lib/un-observances.js';

test('the public edition changes at 8 a.m. Lagos time on Tuesday', () => {
  const before = getUnObservancesEdition(new Date('2026-12-08T06:59:59Z'));
  const after = getUnObservancesEdition(new Date('2026-12-08T07:00:00Z'));

  assert.equal(before.start.toISOString(), '2026-12-01T00:00:00.000Z');
  assert.equal(after.start.toISOString(), '2026-12-08T00:00:00.000Z');
  assert.deepEqual(after.thisWeek.map(({ date }) => date), ['2026-12-09', '2026-12-10', '2026-12-12']);
  assert.equal(after.thisWeek[1].related.href, '/news/16-days-of-activism-2026');
  assert.equal(after.upcoming[0].date, '2026-12-18');
});

test('a weekly edition can include New Year dates and upcoming entries from the next year', () => {
  const edition = getUnObservancesEdition(new Date('2026-12-29T07:00:00Z'));

  assert.equal(edition.end.toISOString(), '2027-01-04T00:00:00.000Z');
  assert.deepEqual(edition.thisWeek.map(({ title, date }) => [title, date]), [['World Braille Day', '2027-01-04']]);
  assert.equal(edition.upcoming[0].date, '2027-01-24');
});

test('a week without selected observances has the next dates in chronological order', () => {
  const edition = getUnObservancesEdition(new Date('2027-01-05T07:00:00Z'));

  assert.deepEqual(edition.thisWeek, []);
  assert.deepEqual(edition.upcoming.map(({ date }) => date), ['2027-01-24', '2027-02-02', '2027-02-06']);
});
