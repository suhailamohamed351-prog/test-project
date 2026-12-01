const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');

test('health, account, booking, and admin workflow', async (t) => {
  global.mongoConnected = false;
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).status, 'ok');

  const register = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test Guest', email: 'guest@example.com', password: 'secret123' }),
  });
  assert.equal(register.status, 201);
  const account = await register.json();

  const booking = await fetch(`${base}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test Guest',
      email: 'guest@example.com',
      phone: '+252610000000',
      serviceId: 'signature-cut',
      service: 'Signature cut & style',
      date: '2026-12-10',
      time: '10:30',
      price: 45,
      notes: 'Test booking',
    }),
  });
  assert.equal(booking.status, 201);
  const bookingData = await booking.json();

  const mine = await fetch(`${base}/api/bookings/mine`, {
    headers: { Authorization: `Bearer ${account.token}` },
  });
  assert.equal(mine.status, 200);
  assert.equal((await mine.json()).bookings.length, 1);

  const admin = await fetch(`${base}/api/auth/demo-admin`, { method: 'POST' });
  assert.equal(admin.status, 200);
  const adminData = await admin.json();

  const updated = await fetch(`${base}/api/bookings/${bookingData.booking.id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminData.token}`,
    },
    body: JSON.stringify({ status: 'confirmed' }),
  });
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).booking.status, 'confirmed');
});
