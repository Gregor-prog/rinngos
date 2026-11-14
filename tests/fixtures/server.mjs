import http from 'node:http';
import { spawn } from 'node:child_process';

const eventId = '00000000-0000-4000-8000-000000000001';
const server = http.createServer(async (req, res) => {
  const chunks = []; for await (const chunk of req) chunks.push(chunk);
  const input = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
  res.setHeader('Content-Type', 'application/json');
  let data;
  if (req.url === '/api/v1/events') data = [{ id: eventId, title: 'Confirmed future session', description: 'Fixture session', date: new Date(Date.now() + 86400000).toISOString(), location: 'Online', capacity: 20 }, { id: 'past', title: 'Archived session', description: 'Fixture archive', date: '2000-01-01T10:00:00Z', location: 'Online', capacity: null }];
  else if (req.url.startsWith('/api/v1/resources')) data = [{ id: 'guide', title: 'Reviewed governance guide', description: 'A publication supplied by the test fixture.', category: 'Governance', fileUrl: 'https://example.org/guide.pdf', updatedAt: '2026-11-01T00:00:00Z' }];
  else if (req.url === '/api/v1/clinic/query') data = { answer: 'Reviewed fixture guidance. Contact the Secretariat for a referral.' };
  else if (input.fullName === 'Unavailable') { res.statusCode = 503; res.end(JSON.stringify({ success: false, message: 'Database internal diagnostic should not be displayed' })); return; }
  else data = { id: '00000000-0000-4000-8000-000000000099' };
  if (req.method === 'POST') await new Promise(resolve => setTimeout(resolve, 250));
  res.statusCode = req.method === 'POST' ? 201 : 200;
  res.end(JSON.stringify({ success: true, data }));
});
await new Promise(resolve => server.listen(4105, '127.0.0.1', resolve));
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--webpack', '-p', '3005', '-H', '127.0.0.1'], { stdio: 'inherit', env: { ...process.env, API_ORIGIN: 'http://127.0.0.1:4105', NEXT_TELEMETRY_DISABLED: '1' } });
const stop = () => { child.kill(); server.close(); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
child.on('exit', code => { server.close(); process.exit(code || 0); });
