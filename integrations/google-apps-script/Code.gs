/**
 * RINNGOS website forms -> central submissions workbook.
 *
 * Bind this script to the workbook (Extensions > Apps Script), add the
 * "Google Sheets API" service, run setup() once, then deploy as a web app.
 * Full steps: docs/OPERATIONS.md, "Option A: Apps Script".
 */

// Only these tabs can be written to. Keep in step with lib/form-contracts.js.
const ALLOWED_TABS = [
  'Volunteers',
  'Memberships',
  'Contact',
  'Partnerships',
  'Feedback',
  'Sweep Academy',
  'Co-Working',
  'Events & Webinars',
  'Self-Regulation Readiness',
  'CDP & 2027 TNA',
];
const MAX_COLUMNS = 40;
const SECRET_PROPERTY = 'FORMS_SECRET';

/** Run once from the editor: grants permissions and logs the secret for Vercel. */
function setup() {
  const properties = PropertiesService.getScriptProperties();
  let secret = properties.getProperty(SECRET_PROPERTY);
  if (!secret) {
    secret = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    properties.setProperty(SECRET_PROPERTY, secret);
  }
  const workbook = SpreadsheetApp.getActiveSpreadsheet();
  // Fails here, rather than on a visitor's submission, if the service is missing.
  Sheets.Spreadsheets.get(workbook.getId(), { fields: 'spreadsheetId' });
  console.log('Workbook: ' + workbook.getName());
  console.log('GOOGLE_APPS_SCRIPT_SECRET: ' + secret);
}

function doPost(event) {
  try {
    return reply_(saveSubmission_(event));
  } catch (error) {
    console.error(error);
    return reply_({ ok: false, error: 'write-failed' });
  }
}

function saveSubmission_(event) {
  let input;
  try {
    input = JSON.parse(event.postData.contents);
  } catch (error) {
    return { ok: false, error: 'invalid-json' };
  }

  const secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY);
  if (!secret) return { ok: false, error: 'not-set-up' };
  if (!input || input.secret !== secret) return { ok: false, error: 'unauthorized' };
  if (ALLOWED_TABS.indexOf(input.sheetName) === -1) return { ok: false, error: 'unknown-tab' };
  if (!isTextRow_(input.headers) || !isTextRow_(input.row) || input.headers.length !== input.row.length) {
    return { ok: false, error: 'invalid-row' };
  }

  const workbook = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return { ok: false, error: 'busy' };
  try {
    const tab = workbook.getSheetByName(input.sheetName) || workbook.insertSheet(input.sheetName);
    if (tab.getLastRow() === 0) {
      SpreadsheetApp.flush();
      append_(workbook.getId(), input.sheetName, input.headers);
    }
    const updatedRange = append_(workbook.getId(), input.sheetName, input.row);
    return { ok: true, sheetName: input.sheetName, updatedRange: updatedRange };
  } finally {
    lock.releaseLock();
  }
}

// RAW stores visitor text exactly as typed: "=..." never runs as a formula, and
// phone numbers keep their leading 0 or +. Range.setValues() does neither.
function append_(workbookId, sheetName, values) {
  const range = "'" + sheetName.replace(/'/g, "''") + "'!A:A";
  const result = Sheets.Spreadsheets.Values.append(
    { majorDimension: 'ROWS', values: [values] },
    workbookId,
    range,
    { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' }
  );
  return result.updates.updatedRange;
}

function isTextRow_(row) {
  return Array.isArray(row) && row.length > 0 && row.length <= MAX_COLUMNS &&
    row.every(function (value) { return typeof value === 'string'; });
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
