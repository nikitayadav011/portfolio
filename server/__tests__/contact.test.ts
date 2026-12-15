import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createContactApp } from '../contactApp.js';
import { SlidingWindowRateLimiter } from '../rateLimiter.js';

async function startTestServer(options: Parameters<typeof createContactApp>[0] = {}) {
  const app = createContactApp(options);
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;
  return {
    baseUrl,
    close: () => new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
}

test('GET /api/health reports service health and configuration status', async () => {
  const { baseUrl, close } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { ok: boolean; service: string };
    assert.equal(body.ok, true);
    assert.equal(body.service, 'the-world-of-nikkss-api');
  } finally {
    await close();
  }
});

test('POST /api/contact returns 503 with user-friendly message when RESEND_API_KEY / recipient are unconfigured (never fakes success or exposes env names)', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  const prevRecipient = process.env.CONTACT_RECIPIENT_EMAIL;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_RECIPIENT_EMAIL;

  const { baseUrl, close } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Nikita Test',
        email: 'visitor@example.com',
        inquiryType: 'General Inquiry',
        subject: 'Collaboration',
        message: 'Testing that missing Resend config does not fake success.',
        website: '',
      }),
    });
    assert.equal(res.status, 503);
    const body = (await res.json()) as {
      ok: boolean;
      code: string;
      message: string;
      fallbackAvailable?: boolean;
    };
    assert.equal(body.ok, false);
    assert.equal(body.code, 'EMAIL_SERVICE_UNAVAILABLE');
    assert.equal(body.fallbackAvailable, true);
    assert.equal(body.message.includes('RESEND_API_KEY'), false);
    assert.equal(body.message.includes('.env'), false);
  } finally {
    if (prevKey !== undefined) process.env.RESEND_API_KEY = prevKey;
    if (prevRecipient !== undefined) process.env.CONTACT_RECIPIENT_EMAIL = prevRecipient;
    await close();
  }
});

test('POST /api/contact validates email, message length, and honeypot spam trap', async () => {
  const { baseUrl, close } = await startTestServer({
    rateLimiter: new SlidingWindowRateLimiter(20, 60_000),
    emailSender: async () => ({ ok: true, id: 'mock_id' }),
  });

  try {
    // Honeypot triggered
    const spamRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Promo',
        message: 'This is spam content from an automated bot.',
        website: 'http://spam.example',
      }),
    });
    assert.equal(spamRes.status, 400);
    const spamBody = (await spamRes.json()) as { ok: boolean; code: string };
    assert.equal(spamBody.ok, false);
    assert.equal(spamBody.code, 'SPAM_DETECTED');

    // Invalid email
    const badEmailRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Visitor',
        email: 'not-an-email',
        subject: 'Hello',
        message: 'Valid length message body here.',
      }),
    });
    assert.equal(badEmailRes.status, 400);
    const badEmailBody = (await badEmailRes.json()) as { code: string };
    assert.equal(badEmailBody.code, 'INVALID_EMAIL');

    // Invalid or empty inquiry type rejected
    const emptyInquiryRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav',
        email: 'aarav@example.com',
        subject: 'Inquiry',
        inquiryType: '',
        message: 'Valid length message body here.',
      }),
    });
    assert.equal(emptyInquiryRes.status, 400);
    const emptyInquiryBody = (await emptyInquiryRes.json()) as { code: string };
    assert.equal(emptyInquiryBody.code, 'INVALID_INQUIRY_TYPE');

    const badInquiryRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav',
        email: 'aarav@example.com',
        subject: 'Inquiry',
        inquiryType: 'Invalid Category',
        message: 'Valid length message body here.',
      }),
    });
    assert.equal(badInquiryRes.status, 400);
    const badInquiryBody = (await badInquiryRes.json()) as { code: string };
    assert.equal(badInquiryBody.code, 'INVALID_INQUIRY_TYPE');

    // Valid submission succeeds when emailSender confirms
    const validRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav',
        email: 'aarav@example.com',
        subject: 'XR Collaboration',
        inquiryType: 'Job Opportunity',
        message: 'Loved exploring The World of Nikkss and would like to connect.',
        website: '',
      }),
    });
    assert.equal(validRes.status, 200);
    const validBody = (await validRes.json()) as { ok: boolean };
    assert.equal(validBody.ok, true);
  } finally {
    await close();
  }
});

test('POST /api/contact enforces sliding-window rate limiting', async () => {
  const { baseUrl, close } = await startTestServer({
    rateLimiter: new SlidingWindowRateLimiter(2, 60_000),
    emailSender: async () => ({ ok: true, id: 'mock_id' }),
  });

  const payload = JSON.stringify({
    name: 'Visitor',
    email: 'visitor@example.com',
    subject: 'Rate Limit Check',
    message: 'Testing rate limiting window on contact endpoint.',
  });

  try {
    const r1 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    const r2 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    const r3 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });

    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(r3.status, 429);
    const limitBody = (await r3.json()) as { ok: boolean; code: string };
    assert.equal(limitBody.ok, false);
    assert.equal(limitBody.code, 'RATE_LIMITED');
  } finally {
    await close();
  }
});
