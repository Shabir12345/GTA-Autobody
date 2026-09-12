import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

/**
 * Quote-request endpoint.
 *
 * The form previously resolved a two-second timer and told the customer their
 * request had been received, so every lead submitted since launch was silently
 * dropped. This delivers it to the shop and, critically, reports a real failure
 * to the browser when delivery does not happen, so the UI can tell the customer
 * to call instead of falsely confirming.
 *
 * Environment (set in the Vercel project, all environments):
 *   RESEND_API_KEY  required, or requests are rejected with 503
 *   CONTACT_TO      inbox that receives the lead   (default: info@gtaautobody.ca)
 *   CONTACT_FROM    verified Resend sender address
 */

const MAX_LEN = { name: 120, phone: 40, vehicle: 160, details: 4000 } as const;

interface LeadFields {
  name: string;
  phone: string;
  vehicle: string;
  details: string;
}

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function validate(body: Record<string, unknown>): { data?: LeadFields; error?: string } {
  const data: LeadFields = {
    name: clean(body.name, MAX_LEN.name),
    phone: clean(body.phone, MAX_LEN.phone),
    vehicle: clean(body.vehicle, MAX_LEN.vehicle),
    details: clean(body.details, MAX_LEN.details),
  };

  if (!data.name) return { error: 'Please tell us your name.' };
  // Loose on purpose: extensions, spaces and +1 are all fine, we just want
  // enough digits to be a callable number.
  if ((data.phone.match(/\d/g) ?? []).length < 10) {
    return { error: 'Please enter a phone number we can reach you on.' };
  }
  if (!data.vehicle) return { error: 'Please tell us which vehicle it is.' };
  if (!data.details) return { error: 'Please describe the damage.' };

  return { data };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const body = (typeof req.body === 'string' ? safeParse(req.body) : req.body) ?? {};

  // Honeypot: a field hidden from humans. Anything that fills it is a bot, and
  // we accept the request so it does not retry, without sending mail.
  if (clean(body.company, 200)) {
    return res.status(200).json({ ok: true });
  }

  const { data, error } = validate(body);
  if (!data) return res.status(400).json({ ok: false, error });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || 'info@gtaautobody.ca';
  const from = process.env.CONTACT_FROM || 'GTA Autobody Website <onboarding@resend.dev>';

  if (!key) {
    // Fail loudly rather than pretending the lead was delivered.
    console.error('[contact] RESEND_API_KEY is not set; lead was not delivered:', {
      name: data.name,
      phone: data.phone,
    });
    return res.status(503).json({
      ok: false,
      error: 'Our quote form is temporarily unavailable. Please call us and we will help right away.',
    });
  }

  const text = [
    `Name:    ${data.name}`,
    `Phone:   ${data.phone}`,
    `Vehicle: ${data.vehicle}`,
    '',
    'Damage details:',
    data.details,
    '',
    `Submitted: ${new Date().toLocaleString('en-CA', { timeZone: 'America/Toronto' })} (Toronto)`,
  ].join('\n');

  try {
    const resend = new Resend(key);
    const { error: sendError } = await resend.emails.send({
      from,
      to,
      subject: `Quote request — ${data.name} (${data.vehicle})`,
      text,
    });

    if (sendError) {
      console.error('[contact] Resend rejected the message:', sendError);
      return res.status(502).json({
        ok: false,
        error: 'We could not send your request. Please call us and we will take the details.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] Unexpected failure sending lead:', err);
    return res.status(502).json({
      ok: false,
      error: 'We could not send your request. Please call us and we will take the details.',
    });
  }
}

function safeParse(raw: string): Record<string, unknown> | null {
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}
