# Operations and publication gates

## Database
The initial migration reflects the existing Prisma schema. For a new empty database, use `npm run prisma:deploy` from `backend`. This task did not connect to a live database or apply migrations.

If an existing database already has these tables, compare it with `prisma/schema.prisma`, back it up, and baseline the initial migration with `npx prisma migrate resolve --applied 20261114000000_initial` only after confirming they match. Do not apply the initial CREATE TABLE statements to an existing schema.

Use a dedicated application database role. Store secrets in the host secret manager. Test restores before launch. Agree a retention/deletion policy and appoint an owner for safeguarding access.

## First administrator
In an authorized backend shell, set temporary process-local `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_NAME` and `BOOTSTRAP_ADMIN_PASSWORD` (at least 12 characters). Run `npm run admin:bootstrap`, then remove those variables. The command refuses to run when a super administrator already exists and prints no credentials. Do not place bootstrap credentials in repository files.

The existing authenticated API supports administrators; a complete staff dashboard and member account portal are not part of this implementation. Use approved internal API tooling until those products are scoped. Public navigation does not advertise nonexistent portals.

The upstream token-protected HTTP administrator bootstrap is retained and disabled by default. It is enabled only when `ADMIN_BOOTSTRAP_TOKEN` is explicitly configured, and refuses creation after an administrator exists. Prefer the local bootstrap command; remove any temporary HTTP bootstrap token after setup.

Volunteer interest forms use the Secretariat contact workflow (and are saved to the `Volunteers` worksheet when Google Sheets is configured). Their affiliation is included in the saved message, and the visitor receives a `VOL-` reference.

## Google Sheets workbook
The website routes form submissions to dedicated tabs in the central Google Sheets workbook:
- `Volunteers` (`volunteer-registration`)
- `Memberships` (`membership-registration`)
- `Contact` (`contact-form`)
- `Partnerships` (`partnership-enquiry`)
- `Feedback` (`feedback-submission`)
- `Sweep Academy` (`sweep-academy-enrolment`)
- `Co-Working` (`coworking-booking`)
- `Events & Webinars` (`webinar-registration`)
- `Self-Regulation Readiness` (`self-regulation-readiness`)
- `CDP & 2027 TNA` (`cdp-tna-survey`)

### Option A: Apps Script (no Google Cloud setup)
Do this signed in to the Google account that owns the workbook. The script runs as whoever deploys it, so submissions stop if that account loses access.
1. Open the workbook and choose Extensions > Apps Script. Replace the contents of `Code.gs` with `integrations/google-apps-script/Code.gs`.
2. Next to Services, choose +, select Google Sheets API, keep the name `Sheets`, and add it.
3. Select the `setup` function, choose Run and approve the permissions. Copy the secret from the execution log.
4. Choose Deploy > New deployment > Web app. Set Execute as to Me and Who has access to Anyone. Copy the URL ending in `/exec`.
5. In the website host, set `GOOGLE_APPS_SCRIPT_URL` and `GOOGLE_APPS_SCRIPT_SECRET` for Production, then redeploy.

After editing the script, use Deploy > Manage deployments > Edit > New version so the URL stays the same. Anyone who can edit the workbook can read the secret. To replace it, delete `FORMS_SECRET` under Project Settings > Script Properties, run `setup` again and update the website host.

### Option B: Google service account
Set `GOOGLE_SHEETS_SPREADSHEET_ID` and share the workbook with the configured Google Service Account email (`Editor` access). Keep `GOOGLE_SERVICE_ACCOUNT_JSON` / `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` strictly in server-side environment secrets (never `NEXT_PUBLIC_`).

With either option, missing worksheet tabs and header rows are created automatically on first submission.

Both assessments require a confirmed workbook write before returning a receipt. Existing operational forms continue to use the API when configured and log any Sheets sync failure. Event registration requires the API so event availability and capacity are checked before a registration can be recorded. The separately hosted Step-Down Training Google Form manages its response workbook through Google Forms.

## Content approval
- Upload approved publication files to an HTTPS document host and create Resource records through the authenticated API. Verify file URLs and permissions.
- Create confirmed Event records, with actual dates/times, location and capacity. Past events automatically leave registration.
- Review Clinic entries before adding them. Include source URLs and review dates within answer text. Review the knowledge base periodically.
- Supply approved leadership names, biographies, photos and publication consent before replacing role summaries.
- Supply LGA-specific approved plans and their approval dates before changing their proposed status.
- Restore partner badges or impact totals only with evidence, reporting periods and Secretariat approval.
- Verify the configured contact addresses and safeguarding routing before inviting public submissions.

## Release gate
Run lint, unit, API and browser tests, then both builds. In staging, connect real PostgreSQL and verify each saved reference, access controls, event duplicate/capacity behavior under concurrency, and failed-API handling. Smoke-test the deployed frontend proxy, HTTPS, CORS and per-visitor rate limiting. Set up error monitoring, transactional email delivery and backup/restore checks before calling the service operational.

The backend readiness endpoint checks database connectivity and returns 503 if unavailable. Public error responses must not include secrets, database errors, form content or participant records.

## Dependency follow-up

The frontend production-only audit is clean. The lint toolchain currently has seven moderate transitive advisory findings through `@typescript-eslint` / `minimatch`; the compatible audit-fix command leaves them unresolved. Review a patched upstream lint release before the next maintenance checkpoint. The backend dependency audit is a separate release check.
