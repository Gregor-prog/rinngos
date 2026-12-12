import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import {
  appendFormSubmissionToSheet,
  buildSubmissionRow,
  clearGoogleSheetsCaches,
  createServiceAccountJwt,
  extractSpreadsheetId,
  formatA1Range,
  getGoogleSheetsConfig,
  isGoogleSheetsConfigured,
} from '../../lib/google-sheets.js';
import { formContracts, prepareSubmission } from '../../lib/form-contracts.js';

const { privateKey: TEST_PRIVATE_KEY, publicKey: TEST_PUBLIC_KEY } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
});

const TEST_EMAIL = 'rinngos-forms@example-project.iam.gserviceaccount.com';
const TEST_SPREADSHEET_ID = '1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789';

test('extractSpreadsheetId supports bare IDs and full Google Sheets URLs', () => {
  assert.equal(extractSpreadsheetId(TEST_SPREADSHEET_ID), TEST_SPREADSHEET_ID);
  assert.equal(
    extractSpreadsheetId(`https://docs.google.com/spreadsheets/d/${TEST_SPREADSHEET_ID}/edit#gid=12345`),
    TEST_SPREADSHEET_ID,
  );
  assert.equal(extractSpreadsheetId('https://example.com/not-a-sheet'), null);
  assert.equal(extractSpreadsheetId(''), null);
});

test('getGoogleSheetsConfig parses both split env vars and JSON credentials', () => {
  const escapedKey = TEST_PRIVATE_KEY.replace(/\n/g, '\\n');
  const splitEnv = {
    GOOGLE_SHEETS_SPREADSHEET_ID: TEST_SPREADSHEET_ID,
    GOOGLE_SERVICE_ACCOUNT_EMAIL: TEST_EMAIL,
    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: `"${escapedKey}"`,
  };
  assert.equal(isGoogleSheetsConfigured(splitEnv), true);
  assert.equal(getGoogleSheetsConfig(splitEnv).clientEmail, TEST_EMAIL);
  assert.equal(getGoogleSheetsConfig(splitEnv).privateKey, TEST_PRIVATE_KEY);

  const jsonString = JSON.stringify({ client_email: TEST_EMAIL, private_key: TEST_PRIVATE_KEY });
  const jsonEnv = {
    GOOGLE_SHEETS_SPREADSHEET_ID: `https://docs.google.com/spreadsheets/d/${TEST_SPREADSHEET_ID}/edit`,
    GOOGLE_SERVICE_ACCOUNT_JSON: jsonString,
  };
  assert.equal(getGoogleSheetsConfig(jsonEnv).spreadsheetId, TEST_SPREADSHEET_ID);
  assert.equal(getGoogleSheetsConfig(jsonEnv).clientEmail, TEST_EMAIL);

  const base64Env = {
    GOOGLE_SHEETS_SPREADSHEET_ID: TEST_SPREADSHEET_ID,
    GOOGLE_SERVICE_ACCOUNT_JSON: Buffer.from(jsonString, 'utf8').toString('base64'),
  };
  assert.equal(getGoogleSheetsConfig(base64Env).clientEmail, TEST_EMAIL);
  assert.equal(isGoogleSheetsConfigured({ GOOGLE_SHEETS_SPREADSHEET_ID: TEST_SPREADSHEET_ID }), false);
});

test('createServiceAccountJwt signs verifiable RS256 assertions', () => {
  const jwt = createServiceAccountJwt(TEST_EMAIL, TEST_PRIVATE_KEY, 1700000000);
  const [headerB64, payloadB64, signatureB64] = jwt.split('.');
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  assert.equal(verifier.verify(TEST_PUBLIC_KEY, signatureB64, 'base64url'), true);
  const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  assert.equal(payload.iss, TEST_EMAIL);
  assert.equal(payload.scope, 'https://www.googleapis.com/auth/spreadsheets');
});

test('formatA1Range escapes single quotes in worksheet names', () => {
  assert.equal(formatA1Range("CEO's Tab", 'A1'), "'CEO''s Tab'!A1");
  assert.equal(formatA1Range('Events & Webinars', 'A:A'), "'Events & Webinars'!A:A");
});

test('appendFormSubmissionToSheet creates missing worksheet, writes headers, and appends rows cleanly', async () => {
  clearGoogleSheetsCaches();
  const requests = [];
  const existingSheets = new Set(['Step-Down Training']);
  const sheetRows = new Map();

  const mockFetch = async (url, options = {}) => {
    const method = options.method || 'GET';
    const body = options.body && url !== 'https://oauth2.googleapis.com/token' ? JSON.parse(options.body) : null;
    requests.push({ method, url, body });

    if (url === 'https://oauth2.googleapis.com/token') {
      return new Response(JSON.stringify({ access_token: 'mock-access-token', expires_in: 3600 }), { status: 200 });
    }
    if (url.includes('?fields=sheets.properties.title')) {
      return new Response(
        JSON.stringify({ sheets: [...existingSheets].map((title) => ({ properties: { title } })) }),
        { status: 200 },
      );
    }
    if (url.endsWith(':batchUpdate')) {
      for (const req of body.requests) {
        if (req.addSheet?.properties?.title) existingSheets.add(req.addSheet.properties.title);
      }
      return new Response(JSON.stringify({ replies: [{}] }), { status: 200 });
    }
    if (method === 'PUT' && url.includes('/values/')) {
      const sheetName = decodeURIComponent(url.split('/values/')[1].split('!')[0]).replace(/^'|'$/g, '').replace(/''/g, "'");
      sheetRows.set(sheetName, [...body.values]);
      return new Response(JSON.stringify({ updatedRows: 1 }), { status: 200 });
    }
    if (method === 'POST' && url.includes(':append')) {
      const sheetName = decodeURIComponent(url.split('/values/')[1].split('!')[0]).replace(/^'|'$/g, '').replace(/''/g, "'");
      const rows = sheetRows.get(sheetName) || [];
      rows.push(...body.values);
      sheetRows.set(sheetName, rows);
      return new Response(JSON.stringify({ updates: { updatedRange: `'${sheetName}'!A2:F2` } }), { status: 200 });
    }
    return new Response(JSON.stringify({ error: { message: 'Unexpected URL' } }), { status: 404 });
  };

  const env = {
    GOOGLE_SHEETS_SPREADSHEET_ID: TEST_SPREADSHEET_ID,
    GOOGLE_SERVICE_ACCOUNT_EMAIL: TEST_EMAIL,
    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: TEST_PRIVATE_KEY,
  };

  const submission1 = prepareSubmission('volunteer-registration', {
    fullName: 'Adaeze Obi',
    email: 'ADAEZE@EXAMPLE.ORG',
    phone: '+2348033402265',
    affiliation: 'Port Harcourt Youth Coalition',
  });

  const result1 = await appendFormSubmissionToSheet(
    {
      sheetName: submission1.sheetName,
      columns: submission1.columns,
      sheetData: submission1.sheetData,
      reference: 'VOL-001',
      submittedAt: '2026-12-09T14:00:00.000Z',
    },
    { env, fetchImpl: mockFetch, nowMs: 1_700_000_000_000 },
  );

  assert.equal(result1.sheetName, 'Volunteers');
  assert.equal(existingSheets.has('Volunteers'), true);
  assert.deepEqual(sheetRows.get('Volunteers'), [
    ['Submitted At', 'Reference', 'Full Name', 'Email', 'Phone', 'Affiliation'],
    ['2026-12-09T14:00:00.000Z', 'VOL-001', 'Adaeze Obi', 'adaeze@example.org', '+2348033402265', 'Port Harcourt Youth Coalition'],
  ]);

  // Second submission to the same worksheet reuses cached OAuth token and worksheet initialization.
  const countBefore = requests.length;
  await appendFormSubmissionToSheet(
    {
      sheetName: submission1.sheetName,
      columns: submission1.columns,
      sheetData: { ...submission1.sheetData, fullName: 'Chidi Eze' },
      reference: 'VOL-002',
      submittedAt: '2026-12-09T14:05:00.000Z',
    },
    { env, fetchImpl: mockFetch, nowMs: 1_700_000_060_000 },
  );
  assert.equal(requests.length - countBefore, 1);
  assert.equal(sheetRows.get('Volunteers').length, 3);

  for (const [name, contract] of Object.entries(formContracts)) {
    if (name === 'volunteer-registration') continue;
    const { sheetName, columns } = contract;
    const reference = `${contract.prefix}-TEST`;
    const sheetData = Object.fromEntries(contract.fields.map((field) => [field, `test-${field}`]));
    await appendFormSubmissionToSheet({ sheetName, columns, sheetData, reference }, { env, fetchImpl: mockFetch });

    assert.equal(sheetRows.get(sheetName)[0][1], 'Reference');
    assert.equal(sheetRows.get(sheetName)[1][1], reference);
    assert.equal(sheetRows.get(sheetName)[1].length, columns.length);
  }
});

test('appendFormSubmissionToSheet writes headers to an existing empty worksheet', async () => {
  clearGoogleSheetsCaches();
  const writtenHeaders = [];
  const appendedRows = [];

  const mockFetch = async (url, options = {}) => {
    const method = options.method || 'GET';
    const body = options.body && url !== 'https://oauth2.googleapis.com/token' ? JSON.parse(options.body) : null;
    if (url === 'https://oauth2.googleapis.com/token') {
      return new Response(JSON.stringify({ access_token: 'tok', expires_in: 3600 }), { status: 200 });
    }
    if (url.includes('?fields=sheets.properties.title')) {
      return new Response(JSON.stringify({ sheets: [{ properties: { title: 'Contact' } }] }), { status: 200 });
    }
    if (method === 'GET' && url.includes('/values/')) {
      return new Response(JSON.stringify({ range: "'Contact'!1:1" }), { status: 200 });
    }
    if (method === 'PUT' && url.includes('/values/')) {
      writtenHeaders.push(...body.values);
      return new Response(JSON.stringify({ updatedRows: 1 }), { status: 200 });
    }
    if (method === 'POST' && url.includes(':append')) {
      appendedRows.push(...body.values);
      return new Response(JSON.stringify({ updates: { updatedRange: "'Contact'!A2:F2" } }), { status: 200 });
    }
    return new Response('{}', { status: 404 });
  };

  const env = {
    GOOGLE_SHEETS_SPREADSHEET_ID: TEST_SPREADSHEET_ID,
    GOOGLE_SERVICE_ACCOUNT_EMAIL: TEST_EMAIL,
    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: TEST_PRIVATE_KEY,
  };
  const submission = prepareSubmission('contact-form', {
    fullName: 'Visitor',
    email: 'v@example.org',
    message: '=SUM(A1:A2)',
  });

  await appendFormSubmissionToSheet(
    {
      sheetName: submission.sheetName,
      columns: submission.columns,
      sheetData: submission.sheetData,
      reference: 'MSG-123',
      submittedAt: '2026-12-09T14:10:00.000Z',
    },
    { env, fetchImpl: mockFetch, nowMs: 1_700_000_000_000 },
  );

  assert.deepEqual(writtenHeaders, [['Submitted At', 'Reference', 'Full Name', 'Email', 'Phone', 'Message']]);
  assert.deepEqual(appendedRows, [['2026-12-09T14:10:00.000Z', 'MSG-123', 'Visitor', 'v@example.org', '', '=SUM(A1:A2)']]);
  assert.deepEqual(
    buildSubmissionRow({
      columns: submission.columns,
      sheetData: submission.sheetData,
      reference: 'MSG-123',
      submittedAt: '2026-12-09T14:10:00.000Z',
    }),
    ['2026-12-09T14:10:00.000Z', 'MSG-123', 'Visitor', 'v@example.org', '', '=SUM(A1:A2)'],
  );
});
