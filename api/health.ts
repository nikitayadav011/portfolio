import type { IncomingMessage, ServerResponse } from 'node:http';

export default function handler(_req: IncomingMessage, res: ServerResponse): void {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(
    JSON.stringify({
      ok: true,
      service: 'the-world-of-nikkss-api',
      emailConfigured: Boolean(
        process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_RECIPIENT_EMAIL?.trim()
      ),
    })
  );
}
