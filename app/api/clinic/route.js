import { apiRequest, ApiError } from '@/lib/api-server';
import { isWebsiteRequest } from '@/lib/request-origin';

export async function POST(request) {
  if (!isWebsiteRequest(request)) return Response.json({ message: 'Please use the RINNGOS website.' }, { status: 403 });
  try {
    const body = await request.text();
    if (body.length > 10000) return Response.json({ message: 'Please shorten your question.' }, { status: 413 });
    const input = JSON.parse(body);
    if (typeof input.query !== 'string' || !input.query.trim() || input.query.length > 2000) return Response.json({ message: 'Enter a general question of up to 2,000 characters.' }, { status: 400 });
    const result = await apiRequest('clinic/query', { method: 'POST', body: JSON.stringify({ query: input.query.trim() }) });
    return Response.json({ answer: result.answer }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return Response.json({ message: error instanceof SyntaxError ? 'Please enter a valid question.' : error instanceof ApiError ? error.message : 'Guidance is temporarily unavailable.' }, { status: error instanceof SyntaxError ? 400 : error instanceof ApiError ? error.status : 503 });
  }
}
