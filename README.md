# RINNGOS
Next.js frontend and NestJS/PostgreSQL API for the Rivers Network of NGOs.

The implementation phases and remaining publication/deployment gates are tracked in [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md).

## Requirements
- Node.js 22 LTS or newer; use the same supported Node release in CI and hosting.
- PostgreSQL, a hosted NestJS service, and separate randomly generated JWT secrets.
- Install frontend dependencies with `npm ci` and backend dependencies with `npm --prefix backend ci`.

## Local development
1. Copy `.env.example` to `.env.local` and set `API_ORIGIN` to your NestJS server origin, without an API path.
2. Copy `backend/.env.example` to `backend/.env`. Set `DATABASE_URL` and two different random JWT secrets, each at least 32 characters. Generate each value separately with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`.
3. In `backend`, run `npm run prisma:generate` and `npm run prisma:deploy` against a new development database.
4. Run `npm --prefix backend run start:dev`, then `npm run dev`. The frontend uses port 3002; the API uses port 4000.
5. Bootstrap the first administrator with `npm --prefix backend run admin:bootstrap` using the process-local variables described in [docs/OPERATIONS.md](docs/OPERATIONS.md).

## Verification
- `npm run lint` — JavaScript/React checks.
- `npm test` — submission contract, event date and navigation checks.
- `npm run build` — production frontend build.
- `npm --prefix backend test` — backend build plus API privacy/validation/permission regression tests using an isolated Prisma test double.
- `npm run test:e2e` — desktop/mobile browser flows against an isolated fixture API. Install the browser first with `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to a local Chromium executable.
- Real PostgreSQL concurrency, migration, persistence, backup and email delivery still require staging acceptance.

## Forms and content
The website posts to its own allowlisted API routes, which validate inputs via `lib/form-contracts.js` and write to separate worksheets in the shared Google Sheets workbook (the same workbook used by the Step-Down Training Google Form) and/or forward to the NestJS API when `API_ORIGIN` is configured. Success is displayed only after confirmation is returned. Browser storage is never used to retain submissions; legacy copies are removed when their forms load. Native Netlify Forms is no longer used.

### Google Sheets configuration
Either attach the Apps Script in `integrations/google-apps-script/` to the workbook and set `GOOGLE_APPS_SCRIPT_URL` and `GOOGLE_APPS_SCRIPT_SECRET` (steps in [docs/OPERATIONS.md](docs/OPERATIONS.md)), or use a Google service account as described below.

To connect all website forms to the Step-Down Training workbook, set `GOOGLE_SHEETS_SPREADSHEET_ID` plus either `GOOGLE_SERVICE_ACCOUNT_JSON` or `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` in server-side environment variables (never `NEXT_PUBLIC_`), and share the workbook with the service account email as **Editor**. Each form automatically creates and populates its own worksheet tab (`Volunteers`, `Memberships`, `Contact`, `Partnerships`, `Feedback`, `Sweep Academy`, `Co-Working`, `Events & Webinars`, `Self-Regulation Readiness`, and `CDP & 2027 TNA`).

Events, Clinic guidance and centrally managed resources come from the API database. The Resource Library also indexes approved publications in `lib/published-resources.js`, which remain searchable when the API is unavailable. To publish a site-hosted annual report, add the approved PDF under `public/assets/publications/` and list it there with the category `Annual Report`. Empty and unavailable states are explicit. There are no fabricated event dates, publication downloads, leadership identities or impact totals. An event retry using the same email returns its original reference; event registrations enforce capacity within a serializable transaction. Co-working submissions request availability; they do not reserve a room automatically.

The Clinic searches curated entries and does not call a generative model. Administrators must review guidance, include source links and review dates in answer text, and keep entries current. Membership lookup exposes only approved/revalidated organisation names, acronyms, LGA, thematic area and status; applicant contact details and attendee lists require administrator authentication.

## Deployment
The frontend can deploy using the existing Netlify configuration or another Next.js-compatible host. Set server-side `API_ORIGIN` to the HTTPS backend origin and `SITE_URL` to the canonical website origin. Do not expose database credentials or JWT secrets through `NEXT_PUBLIC_` variables.

The backend is deployed separately: `npm ci`, `npm run prisma:generate`, `npm run build`, `npm run prisma:deploy`, then `npm run start:prod`. Production uses `.build`; the legacy tracked `dist` directory is not used. Restrict CORS to trusted website origins and configure rate limits for the reverse-proxy topology. A shared frontend proxy can otherwise aggregate visitor traffic into one backend rate-limit bucket.

No confirmation email transport is configured. The on-screen reference confirms receipt; setting up a transactional email provider, approved templates and delivery monitoring is a separate release dependency.
