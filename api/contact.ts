import type { IncomingMessage, ServerResponse } from 'node:http';
import { sendContactEmail } from '../server/emailService.js';
import { SlidingWindowRateLimiter } from '../server/rateLimiter.js';
import { validateContactPayload } from '../server/validation.js';

const limiter = new SlidingWindowRateLimiter(5, 15 * 60 * 1000);

type VercelReq = IncomingMessage & {
  body?: unknown;
  method?: string;
};

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelReq): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  return await new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk: Buffer | string) => {
      raw += chunk.toString();
      if (raw.length > 24_000) {
        resolve(null);
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : null);
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export default async function handler(req: VercelReq, res: ServerResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Method not allowed. Use POST.',
    });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
    req.socket?.remoteAddress ||
    'unknown';

  const rate = limiter.check(clientIp);
  res.setHeader('X-RateLimit-Remaining', String(rate.remaining));
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSeconds));
    sendJson(res, 429, {
      ok: false,
      code: 'RATE_LIMITED',
      message: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
    });
    return;
  }

  const body = await readJsonBody(req);
  const validation = validateContactPayload(body);
  if (!validation.ok) {
    sendJson(res, validation.status, {
      ok: false,
      code: validation.code,
      message: validation.message,
    });
    return;
  }

  const result = await sendContactEmail(validation.data);
  if (!result.ok) {
    sendJson(res, result.status, {
      ok: false,
      code: result.code,
      message: result.message,
      fallbackAvailable: result.fallbackAvailable ?? false,
    });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    message: 'Your message has been delivered successfully.',
  });
}
