import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sendContactEmail, type EmailSendResult } from './emailService.js';
import { SlidingWindowRateLimiter } from './rateLimiter.js';
import { validateContactPayload, type ValidatedContactPayload } from './validation.js';

export interface CreateContactAppOptions {
  rateLimiter?: SlidingWindowRateLimiter;
  emailSender?: (payload: ValidatedContactPayload) => Promise<EmailSendResult>;
  serveStatic?: boolean;
}

export function createContactApp(options: CreateContactAppOptions = {}) {
  const app = express();
  const limiter = options.rateLimiter ?? new SlidingWindowRateLimiter(5, 15 * 60 * 1000);
  const dispatchEmail = options.emailSender ?? sendContactEmail;

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  const allowedOrigin = process.env.ALLOWED_ORIGIN?.trim();
  app.use(
    cors({
      origin: allowedOrigin ? allowedOrigin.split(',').map((o) => o.trim()) : true,
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );

  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'the-world-of-nikkss-api',
      emailConfigured: Boolean(
        process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_RECIPIENT_EMAIL?.trim()
      ),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rate = limiter.check(clientIp);
    res.setHeader('X-RateLimit-Remaining', String(rate.remaining));

    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.ok) {
      res.status(validation.status).json({
        ok: false,
        code: validation.code,
        message: validation.message,
      });
      return;
    }

    const result = await dispatchEmail(validation.data);
    if (!result.ok) {
      res.status(result.status).json({
        ok: false,
        code: result.code,
        message: result.message,
        fallbackAvailable: result.fallbackAvailable ?? false,
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: 'Your message has been delivered successfully.',
    });
  });

  if (options.serveStatic) {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const distDir = path.resolve(__dirname, '../dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}
