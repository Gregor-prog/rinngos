import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { formContracts } from '../../lib/form-contracts.js';
import { appendFormSubmissionToSheet, getAppsScriptConfig, isGoogleSheetsConfigured } from '../../lib/google-sheets.js';

const source = readFileSync(new URL('../../integrations/google-apps-script/Code.gs', import.meta.url), 'utf8');
const URL_OK = 'https://script.google.com/macros/s/AKfycb_test-ID/exec';

// Runs the real Code.gs against an in-memory workbook.
function loadScript() {
  const tabs = new Map([['Step-Down Training', [['Existing']]]]);
  const properties = new Map();
  const options = [];
  const logs = [];
  const tab = (name) => tabs.has(name) ? { getLastRow: () => tabs.get(name).length } : null;
  const workbook = {
    getId: () => 'workbook-id',
    getName: () => 'Test workbook',
    getSheetByName: tab,
    insertSheet: (name) => { tabs.set(name, []); return tab(name); },
  };
  let uuid = 0;
  const context = vm.createContext({
    console: { log: (line) => logs.push(line), error() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => properties.get(k) ?? null, setProperty: (k, v) => properties.set(k, v) }) },
    Utilities: { getUuid: () => `0000000${uuid++}-0000-4000-8000-000000000000` },
    SpreadsheetApp: { getActiveSpreadsheet: () => workbook, flush() {} },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
    Sheets: { Spreadsheets: {
      get: () => ({}),
      Values: { append: (body, id, range, opts) => {
        const name = range.replace(/^'|'!A:A$/g, '');
        tabs.get(name).push(...body.values.map((row) => [...row]));
        options.push(opts.valueInputOption);
        return { updates: { updatedRange: `${range}:${tabs.get(name).length}` } };
      } },
    } },
  });
  vm.runInContext(source, context);
  const post = (contents) => JSON.parse(context.doPost({ postData: { contents } }).text);
  const fetchImpl = async (url, init) => new Response(JSON.stringify(post(init.body)), { status: 200 });
  return { context, tabs, properties, options, logs, post, fetchImpl };
}

function envFor(script) {
  script.context.setup();
  return { GOOGLE_APPS_SCRIPT_URL: URL_OK, GOOGLE_APPS_SCRIPT_SECRET: script.properties.get('FORMS_SECRET') };
}

function submission(name, extra = {}) {
  const { sheetName, columns, fields, prefix } = formContracts[name];
  return { sheetName, columns, reference: `${prefix}-1`, submittedAt: '2026-12-30T10:00:00.000Z', sheetData: { ...Object.fromEntries(fields.map((f) => [f, `test-${f}`])), ...extra } };
}

test('Apps Script settings need a deployed web app URL and a secret', () => {
  assert.equal(isGoogleSheetsConfigured({ GOOGLE_APPS_SCRIPT_URL: URL_OK, GOOGLE_APPS_SCRIPT_SECRET: 's' }), true);
  assert.ok(getAppsScriptConfig({ GOOGLE_APPS_SCRIPT_URL: 'https://script.google.com/a/macros/example.org/s/abc/exec', GOOGLE_APPS_SCRIPT_SECRET: 's' }));
  assert.equal(isGoogleSheetsConfigured({ GOOGLE_APPS_SCRIPT_URL: URL_OK }), false);
  for (const url of [URL_OK.replace('/exec', '/dev'), 'https://example.com/macros/s/abc/exec', 'http://script.google.com/macros/s/abc/exec']) {
    assert.equal(getAppsScriptConfig({ GOOGLE_APPS_SCRIPT_URL: url, GOOGLE_APPS_SCRIPT_SECRET: 's' }), null);
  }
});

test('every website form saves to its own tab through the Apps Script', async () => {
  const script = loadScript();
  const env = envFor(script);
  for (const name of Object.keys(formContracts)) {
    const entry = submission(name);
    await appendFormSubmissionToSheet(entry, { env, fetchImpl: script.fetchImpl });
    await appendFormSubmissionToSheet({ ...entry, reference: 'SECOND' }, { env, fetchImpl: script.fetchImpl });
    const rows = script.tabs.get(entry.sheetName);
    assert.deepEqual(rows[0], entry.columns.map((c) => c.header));
    assert.deepEqual(rows.slice(1).map((row) => row[1]), [entry.reference, 'SECOND']);
  }
  assert.equal(script.tabs.size, Object.keys(formContracts).length + 1);
  assert.deepEqual(script.tabs.get('Step-Down Training'), [['Existing']]);
});

test('visitor text is stored raw, never as a formula or number', async () => {
  const script = loadScript();
  const entry = submission('contact-form', { phone: '08012345678', message: '=IMPORTXML("https://example.com")' });
  await appendFormSubmissionToSheet(entry, { env: envFor(script), fetchImpl: script.fetchImpl });
  assert.deepEqual(script.tabs.get('Contact')[1].slice(-2), ['08012345678', '=IMPORTXML("https://example.com")']);
  assert.ok(script.options.every((option) => option === 'RAW'));
});

test('the script rejects a wrong secret, other tabs and malformed rows', async () => {
  const script = loadScript();
  const env = envFor(script);
  const secret = env.GOOGLE_APPS_SCRIPT_SECRET;
  assert.ok(secret.length >= 64);
  await assert.rejects(appendFormSubmissionToSheet(submission('contact-form'), { env: { ...env, GOOGLE_APPS_SCRIPT_SECRET: 'wrong' }, fetchImpl: script.fetchImpl }), { status: 'unauthorized' });
  const send = (body) => script.post(JSON.stringify({ secret, sheetName: 'Contact', headers: ['A'], row: ['b'], ...body })).error;
  assert.equal(send({ sheetName: 'Step-Down Training' }), 'unknown-tab');
  assert.equal(send({ row: ['b', 'c'] }), 'invalid-row');
  assert.equal(send({ row: [1] }), 'invalid-row');
  assert.equal(script.post('not json').error, 'invalid-json');
  assert.equal(script.tabs.has('Contact'), false);

  const unset = loadScript();
  assert.equal(unset.post(JSON.stringify({ sheetName: 'Contact' })).error, 'not-set-up');
});

test('a Google error or sign-in page is never treated as saved', async () => {
  const env = { GOOGLE_APPS_SCRIPT_URL: URL_OK, GOOGLE_APPS_SCRIPT_SECRET: 's' };
  const page = async () => new Response('<html>Sign in</html>', { status: 200 });
  await assert.rejects(appendFormSubmissionToSheet(submission('contact-form'), { env, fetchImpl: page }), { status: 'unexpected-response' });
});
