import crypto from 'node:crypto';
import { apiRequest, ApiError } from '@/lib/api-server';
import { prepareSubmission } from '@/lib/form-contracts';
import { appendFormSubmissionToSheet, isGoogleSheetsConfigured } from '@/lib/google-sheets';
import { isWebsiteRequest } from '@/lib/request-origin';

const PRESERVED_BACKEND_STATUSES = new Set([400, 404, 409, 422, 429]);
const ASSESSMENT_FORMS = new Set(['self-regulation-readiness', 'cdp-tna-survey']);

async function writeToSheet(submission, reference) {
  await appendFormSubmissionToSheet({
    sheetName: submission.sheetName,
    columns: submission.columns,
    sheetData: submission.sheetData,
    reference,
  });
}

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

    const hasApi = Boolean(process.env.API_ORIGIN);
    const hasSheets = isGoogleSheetsConfigured();
    const assessment = ASSESSMENT_FORMS.has(name);
    const eventRegistration = name === 'webinar-registration';
    const unavailable = assessment ? !hasSheets : eventRegistration ? !hasApi : !hasApi && !hasSheets;
    if (unavailable) {
      throw new ApiError('Online submissions are temporarily unavailable. Please try again later or contact the Secretariat.');
    }

    if (hasApi && !assessment) {
      try {
        const record = await apiRequest(submission.endpoint, { method: 'POST', body: JSON.stringify(submission.data) });
        if (!record?.id) throw new ApiError('We could not confirm your submission. Please contact the Secretariat.');
        const reference = `${submission.prefix}-${record.id}`;
        if (hasSheets) {
          try {
            await writeToSheet(submission, reference);
          } catch (sheetError) {
            console.error(`Google Sheets sync failed for form ${name} (${reference}): status=${sheetError?.status || 'unknown'}`);
          }
        }
        return Response.json({ reference }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
      } catch (apiError) {
        if (eventRegistration || !hasSheets || (apiError instanceof ApiError && PRESERVED_BACKEND_STATUSES.has(apiError.status))) {
          throw apiError;
        }
      }
    }

    const reference = `${submission.prefix}-${crypto.randomUUID()}`;
    await writeToSheet(submission, reference);
    return Response.json({ reference }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    if (!(error instanceof ApiError)) {
      console.error(`Google Sheets submission failed for form ${name}: status=${error?.status || 'unknown'}`);
    }
    return Response.json(
      { message: error instanceof ApiError ? error.message : 'We could not confirm delivery. Please try again later.' },
      { status: error instanceof ApiError ? error.status : 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
