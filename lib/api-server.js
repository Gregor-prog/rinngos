// Server-side only: never expose deployment credentials to the browser.
export class ApiError extends Error {
  constructor(message, status = 503) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest(path, options = {}) {
  const origin = process.env.API_ORIGIN;
  if (!origin) throw new ApiError('Online submissions are temporarily unavailable. Please try again later or contact the Secretariat.');
  const url = new URL(origin);
  if (!['https:', 'http:'].includes(url.protocol) || (process.env.NODE_ENV === 'production' && url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname))) throw new ApiError('Online services are temporarily unavailable.');
  let response;
  try {
    response = await fetch(`${origin.replace(/\/$/, '')}/api/v1/${path}`, {
      ...options, headers: { 'Content-Type': 'application/json', ...options.headers }, cache: 'no-store', signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new ApiError('We could not confirm delivery. Please try again later. For event registrations, use the same email address when retrying.');
  }
  let payload;
  try { payload = await response.json(); } catch { throw new ApiError('The service returned an unexpected response. Please contact the Secretariat.'); }
  if (!response.ok || payload.success !== true) {
    const status = [400, 404, 409, 422, 429].includes(response.status) ? response.status : 503;
    const message = status === 503 ? 'The service is temporarily unavailable. Please try again later.' : payload.message;
    throw new ApiError(Array.isArray(message) ? message.join('. ') : typeof message === 'string' ? message : 'Please check your details and try again.', status);
  }
  return payload.data;
}

export async function publicCollection(path) {
  try {
    const result = await apiRequest(path);
    return { items: Array.isArray(result) ? result : [], unavailable: false };
  } catch { return { items: [], unavailable: true }; }
}
