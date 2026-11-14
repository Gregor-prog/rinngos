# RINNGOS phased implementation

Each phase has a code checkpoint and a deployment acceptance gate. No unverified people, statistics, documents or event dates should be published.

All four code checkpoints are implemented locally. Production release remains pending the acceptance gates and inputs below. Email delivery, complete staff/member portals, and verified publication content are separate remaining deliverables.

| Phase | Scope | Acceptance gate |
| --- | --- | --- |
| 1 — Reliable services and privacy | API-backed forms, saved-record references, truthful errors, restricted public records, required secrets | Regression tests pass; staging submissions appear in PostgreSQL; unauthenticated requests cannot retrieve applicants or attendees |
| 2 — Navigation and usable content | Six navigation groups, accurate availability, API-managed events/resources, proposed LGA plans, consistent programme links | Link check passes; Secretariat supplies approved documents, leadership details, partner confirmations and impact evidence |
| 3 — Accessible support | Keyboard navigation, labelled controls, live status messages, reduced motion, API-backed curated Clinic | Keyboard/mobile checks pass; Secretariat reviews and populates the Clinic knowledge base |
| 4 — Maintainable deployment | Supported Next.js, build checks, operational documentation, setup tooling, metadata | Frontend/backend builds and regression tests pass; database migration, backups and recovery are rehearsed in staging |

## Release dependencies

- Backend URL, hosted PostgreSQL, separate strong JWT secrets, and restricted backend access configuration.
- Verified public contact details and designated safeguarding recipient. Safeguarding access must be restricted operationally.
- Approved publication files/URLs, LGA-specific plans with approval dates, named leadership profiles with consent, and evidence for impact figures.
- Confirmed event dates and capacity; approved Clinic entries with source references and review dates in their answer text.
- Email provider and approved message templates. On-screen saved-record references are implemented first; email delivery is a separate integration and must not be claimed before verified.
- Member accounts and a Secretariat dashboard require separate product scope. Misleading portal links are removed until these exist.

## Staging acceptance

1. Submit every form; verify exactly one saved record and the same reference shown to the user.
2. Disconnect the API, submit invalid data, and exercise duplicate/full/past-event responses; verify useful errors and preserved input.
3. Confirm public membership responses contain no contact details and event responses contain no attendees; verify administrator-only endpoints reject unauthenticated requests.
4. Load on a narrow mobile viewport; use only the keyboard to navigate, search, submit and chat.
5. Verify resource URLs, event time zones, contact ownership, retention policy, backups and restricted operational access before launch.

## Local verification

- Next.js 16.4.6 / React 19.3.1 frontend build and NestJS backend build pass.
- ESLint passes; 9 submission/date/navigation/origin unit tests and 9 backend API tests pass.
- Desktop and mobile browser tests cover receipts, pending states, preserved input on failure, legacy-storage removal, keyboard navigation, service content and request rejection.
- Backend tests use an isolated Prisma double; PostgreSQL persistence and concurrent registration capacity still need staging verification.
- Frontend production dependency audit reports no vulnerabilities. Seven moderate advisories remain in development-only lint dependencies; a compatible `npm audit fix` did not resolve them. Track upstream lint dependency updates without forcing incompatible runtime changes.
