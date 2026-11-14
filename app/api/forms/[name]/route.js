import { apiRequest, ApiError } from '@/lib/api-server';
import { prepareSubmission } from '@/lib/form-contracts';
import { isWebsiteRequest } from '@/lib/request-origin';

export async function POST(request, context) {
  const { name } = await context.params;
  if (!isWebsiteRequest(request)) return Response.json({ message: 'Please submit this form from the RINNGOS website.' }, { status: 403 });
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) return Response.json({ message: 'Invalid form format.' }, { status: 415 });
    const body = await request.text();
    if (body.length > 32000) return Response.json({ message: 'Your submission is too long.' }, { status: 413 });
    let input;
    try { input = JSON.parse(body); } catch { return Response.json({ message: 'Invalid form details.' }, { status: 400 }); }
    let submission;
    try { submission = prepareSubmission(name, input); } catch (error) { return Response.json({ message: error.message }, { status: 400 }); }
    const record = await apiRequest(submission.endpoint, { method: 'POST', body: JSON.stringify(submission.data) });
    if (!record?.id) throw new ApiError('We could not confirm your submission. Please contact the Secretariat.');
    return Response.json({ reference: `${submission.prefix}-${record.id}` }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return Response.json({ message: error instanceof ApiError ? error.message : 'We could not confirm delivery. Please try again later.' }, { status: error instanceof ApiError ? error.status : 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
