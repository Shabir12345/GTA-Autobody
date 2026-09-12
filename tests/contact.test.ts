import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/contact.ts';

/**
 * The behaviour that matters here is negative: when a lead cannot be delivered
 * the endpoint must say so. The bug this replaced returned success
 * unconditionally, so every one of these assertions is about NOT reporting a
 * false success.
 *
 * Run with: npm test
 *
 * Lives outside api/ on purpose: Vercel turns every file under api/ into a
 * deployed function, so a test file there would ship as a public endpoint.
 */

interface MockResult {
  status: number;
  body: unknown;
  headers: Record<string, string>;
}

function mockRes() {
  const result: MockResult = { status: 0, body: null, headers: {} };
  const res = {
    status(code: number) {
      result.status = code;
      return res;
    },
    json(payload: unknown) {
      result.body = payload;
      return res;
    },
    setHeader(key: string, value: string) {
      result.headers[key] = value;
      return res;
    },
  };
  return { res, result };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const call = async (req: any) => {
  const { res, result } = mockRes();
  await handler(req, res as never);
  return result;
};

const validBody = {
  name: 'Jane Doe',
  phone: '416-555-0134',
  vehicle: '2019 Honda CR-V',
  details: 'Rear bumper and quarter panel damage from a parking lot collision.',
};

test('rejects non-POST requests', async () => {
  const r = await call({ method: 'GET', body: {} });
  assert.equal(r.status, 405);
  assert.equal(r.headers['Allow'], 'POST');
});

test('reports 503 rather than success when the mail key is missing', async () => {
  delete process.env.RESEND_API_KEY;
  const r = await call({ method: 'POST', body: validBody });

  assert.equal(r.status, 503, 'a lead that cannot be sent must not return 2xx');
  assert.equal((r.body as { ok: boolean }).ok, false);
  // The customer must be pointed somewhere that works.
  assert.match(String((r.body as { error: string }).error), /call/i);
});

test('rejects a missing name', async () => {
  const r = await call({ method: 'POST', body: { ...validBody, name: '   ' } });
  assert.equal(r.status, 400);
  assert.equal((r.body as { ok: boolean }).ok, false);
});

test('rejects a phone number with too few digits', async () => {
  const r = await call({ method: 'POST', body: { ...validBody, phone: '416-555' } });
  assert.equal(r.status, 400);
});

test('accepts a phone number written with punctuation and +1', async () => {
  delete process.env.RESEND_API_KEY;
  const r = await call({ method: 'POST', body: { ...validBody, phone: '+1 (416) 555-0134 ext. 2' } });
  // Passes validation, so it fails later at the missing-key stage, not at 400.
  assert.equal(r.status, 503);
});

test('rejects empty damage details', async () => {
  const r = await call({ method: 'POST', body: { ...validBody, details: '' } });
  assert.equal(r.status, 400);
});

test('swallows honeypot submissions without attempting delivery', async () => {
  delete process.env.RESEND_API_KEY;
  const r = await call({ method: 'POST', body: { ...validBody, company: 'spam-bot-inc' } });
  // 200 so the bot does not retry, and notably NOT the 503 a real lead would
  // get here — proving it short-circuited before the delivery attempt.
  assert.equal(r.status, 200);
  assert.equal((r.body as { ok: boolean }).ok, true);
});

test('parses a JSON string body', async () => {
  delete process.env.RESEND_API_KEY;
  const r = await call({ method: 'POST', body: JSON.stringify(validBody) });
  assert.equal(r.status, 503, 'string bodies must be parsed, not treated as empty');
});

test('rejects an unparseable body', async () => {
  const r = await call({ method: 'POST', body: '{not json' });
  assert.equal(r.status, 400);
});
