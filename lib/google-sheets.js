// Server-side only: never expose Google credentials to the browser.
import crypto from 'node:crypto';

const SHEETS_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';
const REQUEST_TIMEOUT_MS = 10000;
// Apps Script web apps can take several seconds to start; stay under the browser's 20s limit.
const APPS_SCRIPT_TIMEOUT_MS = 17000;
const APPS_SCRIPT_URL = /^https:\/\/script\.google\.com\/(?:a\/macros\/[a-z0-9.-]+|macros)\/s\/[\w-]+\/exec$/i;

const tokenCache = new Map();
const initializedSheets = new Set();
const pendingSheetInit = new Map();

export function clearGoogleSheetsCaches() {
  tokenCache.clear();
  initializedSheets.clear();
  pendingSheetInit.clear();
}

export function extractSpreadsheetId(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const candidate = urlMatch ? urlMatch[1] : trimmed;
  return /^[a-zA-Z0-9-_]+$/.test(candidate) ? candidate : null;
}

function normalizePrivateKey(value) {
  if (typeof value !== 'string') return null;
  let key = value.trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
    key = key.slice(1, -1);
  }
  key = key.replace(/\\n/g, '\n');
  return key.includes('BEGIN') && key.includes('PRIVATE KEY') ? key : null;
}

function parseServiceAccountJson(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const trimmed = raw.trim();
  let jsonText = trimmed;
  if (!trimmed.startsWith('{')) {
    try {
      jsonText = Buffer.from(trimmed, 'base64').toString('utf8');
    } catch {
      return null;
    }
  }
  try {
    const parsed = JSON.parse(jsonText);
    const clientEmail = typeof parsed?.client_email === 'string' ? parsed.client_email.trim() : '';
    const privateKey = normalizePrivateKey(parsed?.private_key);
    if (!clientEmail || !privateKey) return null;
    return { clientEmail, privateKey };
  } catch {
    return null;
  }
}

export function getGoogleSheetsConfig(env = process.env) {
  const spreadsheetId = extractSpreadsheetId(env.GOOGLE_SHEETS_SPREADSHEET_ID);
  if (!spreadsheetId) return null;

  const fromJson = parseServiceAccountJson(env.GOOGLE_SERVICE_ACCOUNT_JSON);
  if (fromJson) return { spreadsheetId, ...fromJson };

  const clientEmail = typeof env.GOOGLE_SERVICE_ACCOUNT_EMAIL === 'string' ? env.GOOGLE_SERVICE_ACCOUNT_EMAIL.trim() : '';
  const privateKey = normalizePrivateKey(env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY);
  if (!clientEmail || !privateKey) return null;

  return { spreadsheetId, clientEmail, privateKey };
}

export function getAppsScriptConfig(env = process.env) {
  const url = typeof env.GOOGLE_APPS_SCRIPT_URL === 'string' ? env.GOOGLE_APPS_SCRIPT_URL.trim() : '';
  const secret = typeof env.GOOGLE_APPS_SCRIPT_SECRET === 'string' ? env.GOOGLE_APPS_SCRIPT_SECRET.trim() : '';
  return APPS_SCRIPT_URL.test(url) && secret ? { url, secret } : null;
}

export function isGoogleSheetsConfigured(env = process.env) {
  return getAppsScriptConfig(env) !== null || getGoogleSheetsConfig(env) !== null;
}

export function createServiceAccountJwt(clientEmail, privateKey, nowSeconds = Math.floor(Date.now() / 1000)) {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: clientEmail,
      scope: SHEETS_SCOPE,
      aud: TOKEN_URL,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  ).toString('base64url');

  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(privateKey, 'base64url');
  return `${unsigned}.${signature}`;
}

export function formatA1Range(sheetName, range) {
  const escaped = String(sheetName).replace(/'/g, "''");
  return `'${escaped}'!${range}`;
}

export function buildSubmissionRow({ columns, sheetData, reference, submittedAt }) {
  return columns.map((column) => {
    if (column.key === 'submittedAt') return submittedAt;
    if (column.key === 'reference') return reference;
    const value = sheetData?.[column.key];
    return typeof value === 'string' ? value : '';
  });
}

async function fetchJson(fetchImpl, url, options = {}) {
  const response = await fetchImpl(url, {
    ...options,
    signal: options.signal ?? AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  return { response, payload };
}

async function getAccessToken({ clientEmail, privateKey, fetchImpl, nowMs }) {
  const cached = tokenCache.get(clientEmail);
  if (cached && cached.expiresAt - nowMs > 60_000) {
    return cached.token;
  }

  const assertion = createServiceAccountJwt(clientEmail, privateKey, Math.floor(nowMs / 1000));
  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  }).toString();

  const { response, payload } = await fetchJson(fetchImpl, TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok || !payload?.access_token) {
    tokenCache.delete(clientEmail);
    const error = new Error('Google OAuth token exchange failed.');
    error.status = response.status;
    throw error;
  }

  const expiresInMs = (Number(payload.expires_in) || 3600) * 1000;
  tokenCache.set(clientEmail, {
    token: payload.access_token,
    expiresAt: nowMs + expiresInMs,
  });
  return payload.access_token;
}

async function ensureWorksheet({ spreadsheetId, sheetName, headers, accessToken, fetchImpl }) {
  const cacheKey = `${spreadsheetId}::${sheetName}`;
  if (initializedSheets.has(cacheKey)) return;

  if (pendingSheetInit.has(cacheKey)) {
    return pendingSheetInit.get(cacheKey);
  }

  const initPromise = (async () => {
    const authHeaders = { Authorization: `Bearer ${accessToken}` };
    const metaUrl = `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties.title`;
    const meta = await fetchJson(fetchImpl, metaUrl, { headers: authHeaders });
    if (!meta.response.ok) {
      const error = new Error('Failed to inspect Google Spreadsheet.');
      error.status = meta.response.status;
      throw error;
    }

    const existingTitles = new Set((meta.payload?.sheets || []).map((s) => s?.properties?.title).filter(Boolean));
    let needsHeader = false;

    if (!existingTitles.has(sheetName)) {
      const batchUrl = `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}:batchUpdate`;
      const addRes = await fetchJson(fetchImpl, batchUrl, {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requests: [{ addSheet: { properties: { title: sheetName } } }],
        }),
      });

      const alreadyExists =
        addRes.response.status === 400 &&
        typeof addRes.payload?.error?.message === 'string' &&
        addRes.payload.error.message.toLowerCase().includes('already exists');

      if (!addRes.response.ok && !alreadyExists) {
        const error = new Error('Failed to create worksheet tab.');
        error.status = addRes.response.status;
        throw error;
      }
      needsHeader = !alreadyExists;
    }

    if (!needsHeader) {
      const headerRange = encodeURIComponent(formatA1Range(sheetName, '1:1'));
      const headerRes = await fetchJson(
        fetchImpl,
        `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${headerRange}`,
        { headers: authHeaders },
      );
      if (!headerRes.response.ok) {
        const error = new Error('Failed to inspect worksheet header row.');
        error.status = headerRes.response.status;
        throw error;
      }
      const firstRow = headerRes.payload?.values?.[0];
      needsHeader = !Array.isArray(firstRow) || firstRow.length === 0;
    }

    if (needsHeader) {
      const writeRange = encodeURIComponent(formatA1Range(sheetName, 'A1'));
      const writeRes = await fetchJson(
        fetchImpl,
        `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${writeRange}?valueInputOption=RAW`,
        {
          method: 'PUT',
          headers: { ...authHeaders, 'Content-Type': 'application/json' },
          body: JSON.stringify({ majorDimension: 'ROWS', values: [headers] }),
        },
      );
      if (!writeRes.response.ok) {
        const error = new Error('Failed to write worksheet header row.');
        error.status = writeRes.response.status;
        throw error;
      }
    }

    initializedSheets.add(cacheKey);
  })();

  pendingSheetInit.set(cacheKey, initPromise);
  try {
    await initPromise;
  } finally {
    pendingSheetInit.delete(cacheKey);
  }
}

// Apps Script answers 200 even for its own errors and sign-in pages, so only an
// explicit { ok: true } for the requested tab counts as saved.
async function appendViaAppsScript({ url, secret, sheetName, headers, row, fetchImpl }) {
  const { response, payload } = await fetchJson(fetchImpl, url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, sheetName, headers, row }),
    signal: AbortSignal.timeout(APPS_SCRIPT_TIMEOUT_MS),
  });
  if (!response.ok || payload?.ok !== true || payload.sheetName !== sheetName) {
    const error = new Error('Apps Script did not confirm the form submission.');
    error.status = !response.ok ? response.status : payload?.error || 'unexpected-response';
    throw error;
  }
  return { sheetName, updatedRange: payload.updatedRange || null };
}

export async function appendFormSubmissionToSheet(
  { sheetName, columns, sheetData, reference, submittedAt = new Date().toISOString() },
  deps = {},
) {
  const env = deps.env || process.env;
  const fetchImpl = deps.fetchImpl || globalThis.fetch;
  const nowMs = deps.nowMs ?? Date.now();

  const appsScript = getAppsScriptConfig(env);
  if (appsScript) {
    return appendViaAppsScript({
      ...appsScript,
      sheetName,
      headers: columns.map((c) => c.header),
      row: buildSubmissionRow({ columns, sheetData, reference, submittedAt }),
      fetchImpl,
    });
  }

  const config = getGoogleSheetsConfig(env);
  if (!config) {
    throw new Error('Google Sheets integration is not configured.');
  }

  const accessToken = await getAccessToken({
    clientEmail: config.clientEmail,
    privateKey: config.privateKey,
    fetchImpl,
    nowMs,
  });

  await ensureWorksheet({
    spreadsheetId: config.spreadsheetId,
    sheetName,
    headers: columns.map((c) => c.header),
    accessToken,
    fetchImpl,
  });

  const row = buildSubmissionRow({ columns, sheetData, reference, submittedAt });
  const appendRange = encodeURIComponent(formatA1Range(sheetName, 'A:A'));
  const appendUrl = `${SHEETS_API_BASE}/${encodeURIComponent(config.spreadsheetId)}/values/${appendRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;

  const appendRes = await fetchJson(fetchImpl, appendUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      majorDimension: 'ROWS',
      values: [row],
    }),
  });

  if (!appendRes.response.ok) {
    initializedSheets.delete(`${config.spreadsheetId}::${sheetName}`);
    if (appendRes.response.status === 401 || appendRes.response.status === 403) {
      tokenCache.delete(config.clientEmail);
    }
    const error = new Error('Failed to append form submission to Google Sheets.');
    error.status = appendRes.response.status;
    throw error;
  }

  return {
    spreadsheetId: config.spreadsheetId,
    sheetName,
    updatedRange: appendRes.payload?.updates?.updatedRange || null,
  };
}
