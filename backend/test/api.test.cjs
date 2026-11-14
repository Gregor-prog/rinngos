require('reflect-metadata');
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { Test } = require('@nestjs/testing');
const { ValidationPipe } = require('@nestjs/common');
const { AppModule } = require('../.build/app.module');
const { PrismaService } = require('../.build/modules/prisma/prisma.service');
const { TransformInterceptor } = require('../.build/common/interceptors/transform.interceptor');
const { HttpExceptionFilter } = require('../.build/common/filters/http-exception.filter');

process.env.JWT_SECRET = 'a'.repeat(64);
process.env.JWT_REFRESH_SECRET = 'b'.repeat(64);
process.env.DATABASE_URL = 'postgresql://unused:unused@127.0.0.1:5432/unused';
process.env.THROTTLE_LIMIT = '1000';
delete process.env.ADMIN_BOOTSTRAP_TOKEN;
const eventId = '00000000-0000-4000-8000-000000000001';
let event = { id: eventId, title: 'Future learning', description: 'Reviewed session', date: new Date(Date.now() + 86400000), location: 'Online', capacity: 2 };
let registrations = [];
let retries = 0;
let databaseReady = true;
let app, base;
const people = [
  { orgName: 'Approved Network', acronym: 'AN', lga: 'Tai', thematic: 'Education', status: 'APPROVED', email: 'private@example.org', phone: 'private', address: 'private', contactName: 'Private Person' },
  { orgName: 'Pending Network', status: 'PENDING', email: 'pending@example.org' },
];
const prisma = {
  $queryRaw: async () => { if (!databaseReady) throw new Error('private DB diagnostic'); return [{ '?column?': 1 }]; },
  membership: {
    findMany: async (query) => people.filter(person => (!query.where.status || query.where.status.in.includes(person.status)) && query.where.OR.some(condition => Object.entries(condition).some(([key, rule]) => person[key]?.toLowerCase().includes(rule.contains.toLowerCase())))).map(person => query.select ? Object.fromEntries(Object.keys(query.select).map(key => [key, person[key]])) : person),
    create: async ({ data }) => ({ id: 'membership-receipt', ...data }),
  },
  event: {
    findMany: async () => [event],
    findUnique: async (query) => query.where.id === eventId ? { ...event, ...(query.include?.registrations ? { registrations: [{ email: 'private-attendee@example.org' }] } : {}) } : null,
  },
  eventRegistration: {
    findUnique: async ({ where }) => registrations.find(record => record.email === where.eventId_email.email) || null,
    count: async () => registrations.length,
    create: async ({ data }) => { const record = { id: 'receipt-' + registrations.length, ...data }; registrations.push(record); return { id: record.id }; },
    findMany: async () => registrations,
  },
  contactMessage: { create: async ({ data }) => ({ id: 'contact-receipt', ...data }) },
  user: { findUnique: async ({ where }) => ['admin', 'member'].includes(where.id) ? { id: where.id, email: where.id + '@example.org', fullName: 'Test User', isActive: true, role: where.id === 'admin' ? 'SECRETARIAT_ADMIN' : 'MEMBER_NGO' } : null },
};
prisma.$transaction = async (callback, options) => {
  assert.equal(options.isolationLevel, 'Serializable');
  if (retries > 0) { retries--; throw { code: 'P2034' }; }
  return callback(prisma);
};

before(async () => {
  const module = await Test.createTestingModule({ imports: [AppModule] }).overrideProvider(PrismaService).useValue(prisma).compile();
  app = module.createNestApplication({ logger: false });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());
  await app.listen(0, '127.0.0.1');
  base = await app.getUrl();
});
after(async () => { await app?.close(); });
async function request(route, body, token) {
  const headers = { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) };
  const response = await fetch(base + '/api/v1/' + route, { headers, ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}) });
  return { status: response.status, payload: await response.json() };
}
test('public membership lookup rejects empty search and excludes pending and personal data', async () => {
  assert.deepEqual((await request('memberships/lookup')).payload.data, []);
  const result = await request('memberships/lookup?q=Network');
  assert.equal(result.status, 200);
  assert.deepEqual(result.payload.data, [{ orgName: 'Approved Network', acronym: 'AN', lga: 'Tai', thematic: 'Education', status: 'APPROVED' }]);
});
test('public event details exclude attendees and admin routes require authentication', async () => {
  const result = await request('events/' + eventId);
  assert.equal(result.status, 200);
  assert.ok(!Object.hasOwn(result.payload.data, 'registrations'));
  for (const route of ['events/' + eventId + '/registrations', 'memberships', 'feedback', 'contact', 'auth/me']) assert.equal((await request(route)).status, 401, route);
  assert.equal((await request('auth/bootstrap-admin', { email: 'admin@example.org', password: 'test-only-long-password', fullName: 'Test Admin' })).status, 403);
});
test('invalid and privilege-injected submissions fail validation', async () => {
  assert.equal((await request('contact', { fullName: 'Visitor', email: 'invalid', message: 'Hi' })).status, 400);
  assert.equal((await request('contact', { fullName: 'Visitor', email: 'v@example.org', message: 'Hi', role: 'SUPER_ADMIN' })).status, 400);
  assert.equal((await request('feedback', { category: 'Safeguarding / Grievance', message: 'Hi' })).status, 400);
});
test('member tokens cannot access attendee data; administrator tokens can', async () => {
  const { JwtService } = require('@nestjs/jwt');
  const jwt = new JwtService({ secret: process.env.JWT_SECRET });
  const member = jwt.sign({ sub: 'member', role: 'MEMBER_NGO' });
  // The strategy resolves the current role from the database, not token claims.
  const admin = jwt.sign({ sub: 'admin', role: 'MEMBER_NGO' });
  assert.equal((await request('events/' + eventId + '/registrations', null, member)).status, 403);
  assert.equal((await request('events/' + eventId + '/registrations', null, admin)).status, 200);
});
test('valid submission returns a persisted record reference', async () => {
  const result = await request('contact', { fullName: 'Visitor', email: 'v@example.org', message: 'Hi' });
  assert.equal(result.status, 201);
  assert.equal(result.payload.data.id, 'contact-receipt');
});
test('event retry returns original receipt and capacity is enforced', async () => {
  registrations = []; retries = 1;
  const first = await request('events/' + eventId + '/register', { fullName: 'First', email: 'FIRST@example.org' });
  const duplicate = await request('events/' + eventId + '/register', { fullName: 'First', email: 'first@example.org' });
  assert.deepEqual(first.payload.data, duplicate.payload.data);
  assert.equal(registrations.length, 1);
  await request('events/' + eventId + '/register', { fullName: 'Second', email: 'second@example.org' });
  assert.equal((await request('events/' + eventId + '/register', { fullName: 'Third', email: 'third@example.org' })).status, 409);
});
test('registration for past events and past booking requests fails', async () => {
  const oldDate = event.date; event.date = new Date('2000-01-01');
  assert.equal((await request('events/' + eventId + '/register', { fullName: 'Late', email: 'late@example.org' })).status, 400);
  event.date = oldDate;
  assert.equal((await request('coworking/book', { fullName: 'Visitor', email: 'v@example.org', date: '2000-01-01' })).status, 400);
});
test('health reports unavailable without leaking database errors', async () => {
  assert.equal((await request('health')).status, 200);
  databaseReady = false;
  const result = await request('health');
  assert.equal(result.status, 503);
  assert.ok(!JSON.stringify(result.payload).includes('private DB diagnostic'));
  databaseReady = true;
});
test('configuration rejects missing, equal and published example secrets', () => {
  const configuration = require('../.build/config/configuration').default;
  const secret = process.env.JWT_SECRET, refresh = process.env.JWT_REFRESH_SECRET;
  delete process.env.JWT_SECRET; assert.throws(configuration);
  process.env.JWT_SECRET = refresh; assert.throws(configuration);
  process.env.JWT_SECRET = 'rinngos_' + 'z'.repeat(64); assert.throws(configuration);
  process.env.JWT_SECRET = secret; assert.doesNotThrow(configuration);
});
