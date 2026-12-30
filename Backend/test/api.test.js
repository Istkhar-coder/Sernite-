const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');

process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sernite_test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-only-signing-secret-not-for-production-123';
process.env.CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const testOrigin = process.env.CLIENT_ORIGIN.split(',')[0].trim();

const app = require('../src/app');
const { requireRole } = require('../src/features/auth/middleware/authenticate');

let server;
let baseUrl;

before(async () => {
  server = await new Promise((resolve) => {
    const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('health endpoint responds without a database-backed session', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('user and admin APIs reject requests without a session cookie', async () => {
  const [userResponse, adminResponse] = await Promise.all([
    fetch(`${baseUrl}/api/user`),
    fetch(`${baseUrl}/api/admin`),
  ]);
  assert.equal(userResponse.status, 401);
  assert.equal(adminResponse.status, 401);
});

test('admin summary and inquiry APIs reject requests without an admin session', async () => {
  const responses = await Promise.all([
    fetch(`${baseUrl}/api/admin/summary`),
    fetch(`${baseUrl}/api/admin/inquiries`),
    fetch(`${baseUrl}/api/admin/inquiries/invalid-id`, { method: 'PATCH' }),
  ]);
  assert.deepEqual(responses.map((response) => response.status), [401, 401, 401]);
});

test('inquiry submissions reject invalid data before persistence', async () => {
  const response = await fetch(`${baseUrl}/api/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /Name is required/);
});

test('state-changing requests reject untrusted browser origins', async () => {
  const response = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: { Origin: 'https://untrusted.example' },
  });
  assert.equal(response.status, 403);
});

test('allowed frontend origin can make credentialed API requests', async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'OPTIONS',
    headers: {
      Origin: testOrigin,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type',
    },
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), testOrigin);
  assert.equal(response.headers.get('access-control-allow-credentials'), 'true');
});

test('role middleware accepts matching accounts and denies the other account type', () => {
  for (const role of ['admin', 'user']) {
    let allowed = false;
    requireRole(role)({ auth: { role } }, {}, (error) => {
      assert.equal(error, undefined);
      allowed = true;
    });
    assert.equal(allowed, true);

    let receivedError;
    const otherRole = role === 'admin' ? 'user' : 'admin';
    requireRole(role)({ auth: { role: otherRole } }, {}, (error) => {
      receivedError = error;
    });
    assert.equal(receivedError.statusCode, 403);
  }
});
