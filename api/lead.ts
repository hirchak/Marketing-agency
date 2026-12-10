import type { VercelRequest, VercelResponse } from '@vercel/node';

declare const process: {
  env: {
    RESEND_API_KEY?: string;
    FAURA_LEADS_TO?: string;
    FAURA_LEADS_FROM?: string;
  };
};

// TODO(founders): Telegram is a later notification channel.
const FIELD_LIMITS = {
  enquiry_type: 60,
  website: 300,
  what_build: 120,
  niche: 300,
  stage: 160,
  friction: 2000,
  budget: 160,
  email: 254,
  telegram: 64,
} as const;

type LeadField = keyof typeof FIELD_LIMITS;
type Lead = Partial<Record<LeadField, string>>;

const FIELD_LABELS: Array<[LeadField, string]> = [
  ['enquiry_type', 'Enquiry type'],
  ['website', 'Website/product'],
  ['what_build', 'Starting option'],
  ['niche', 'Market/audience'],
  ['stage', 'Desired deadline'],
  ['friction', 'Project task'],
  ['budget', 'Budget'],
  ['email', 'Email'],
  ['telegram', 'Telegram'],
];

const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

function readBody(req: VercelRequest): Record<string, unknown> {
  const raw = req.body;
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
}

function cleanLead(body: Record<string, unknown>): Lead {
  const lead: Lead = {};
  for (const [field, limit] of Object.entries(FIELD_LIMITS) as Array<[LeadField, number]>) {
    const value = body[field];
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (trimmed) lead[field] = trimmed.length > limit ? `${trimmed.slice(0, limit)}…` : trimmed;
  }
  return lead;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  // GET/HEAD - health check
  if (req.method === 'GET' || req.method === 'HEAD') {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, HEAD, POST');
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  const body = readBody(req);

  // A filled hidden field gets an honest refusal, so a browser that autofills it never shows a false «sent».
  if (typeof body?.hp_extra === 'string' && body.hp_extra.trim()) {
    res.status(422).json({ error: 'We could not confirm submission. Please keep your answers.' });
    return;
  }

  const elapsed = body?.fillTimeMs;
  if (typeof elapsed !== 'number' || !Number.isSafeInteger(elapsed) || elapsed < 3000) {
    return res.status(200).json({ success: true });
  }

  const lead = cleanLead(body);

  // A truncated address is longer than the limit, so oversized emails are rejected rather than cut.
  if (!lead.email || lead.email.length > FIELD_LIMITS.email || !EMAIL_PATTERN.test(lead.email)) {
    res.status(400).json({ field: 'email', error: 'Check your email address' });
    return;
  }

  if (!lead.friction) {
    return res.status(400).json({ field: 'friction', error: 'Add your enquiry' });
  }

  const email = lead.email;
  const message = FIELD_LABELS.filter(([field]) => lead[field])
    .map(([field, label]) => `${label}: ${lead[field]}`).join('\n');
  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.FAURA_LEADS_TO?.trim();
  if (!key || !to) {
    return res.status(503).json({ error: 'Requests are not open yet.' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FAURA_LEADS_FROM?.trim() || 'Faura <leads@send.motn.systems>',
        to: [to],
        reply_to: email,
        subject: '[Faura Digital] Fit Check enquiry',
        text: `Faura Digital\n\n${message}`,
      }),
    });
    if (response.ok && (await response.json())?.id) {
      return res.status(200).json({ success: true });
    }
  } catch {
    // Network failures and timeouts must leave the visitor's answers available.
  }
  return res.status(502).json({ error: 'We could not confirm submission. Please keep your answers.' });
}
