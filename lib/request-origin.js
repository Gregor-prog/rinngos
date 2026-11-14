// Next.js can normalize the internal request URL to localhost in development.
// Compare the browser origin with the routed Host header as well as the URL.
export function isWebsiteRequest(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const browser = new URL(origin);
    const internal = new URL(request.url);
    if (!['http:', 'https:'].includes(browser.protocol)) return false;
    if (process.env.SITE_URL && browser.origin === new URL(process.env.SITE_URL).origin) return true;
    return browser.protocol === internal.protocol && browser.host === (request.headers.get('host') || internal.host);
  } catch { return false; }
}
