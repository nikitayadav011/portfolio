import { Resend } from 'resend';
import { escapeHtml, type ValidatedContactPayload } from './validation.js';

export type EmailSendResult =
  | { ok: true; id?: string }
  | {
      ok: false;
      status: number;
      code: string;
      message: string;
      fallbackAvailable?: boolean;
    };

export async function sendContactEmail(
  payload: ValidatedContactPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'The World of Nikkss <onboarding@resend.dev>';

  if (!apiKey || !recipient) {
    console.warn(
      '[contact] Email delivery skipped: missing RESEND_API_KEY or CONTACT_RECIPIENT_EMAIL in server environment.'
    );
    return {
      ok: false,
      status: 503,
      code: 'EMAIL_SERVICE_UNAVAILABLE',
      fallbackAvailable: true,
      message:
        'Direct web delivery is temporarily unavailable. Please use your email app below to send your message directly.',
    };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeInquiryType = escapeHtml(payload.inquiryType);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />');

  try {
    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      replyTo: payload.email,
      subject: `[${payload.inquiryType}] ${payload.subject}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#030614; color:#f8fafc; padding:24px; border:1px solid #8b5cf6;">
          <p style="font-family:monospace; font-size:12px; letter-spacing:0.16em; color:#22d3ee; margin:0 0 14px;">
            THE WORLD OF NIKKSS // NEW CONTACT TRANSMISSION
          </p>
          <p style="margin:6px 0;"><strong>Type:</strong> ${safeInquiryType}</p>
          <p style="margin:6px 0;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
          <p style="margin:6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:0; border-top:1px solid #1e293b; margin:16px 0;" />
          <div style="line-height:1.65; color:#cbd5e1;">${safeMessage}</div>
        </div>
      `,
      text: `New message via THE WORLD OF NIKKSS\n\nType: ${payload.inquiryType}\nFrom: ${payload.name} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}`,
    });

    if (error) {
      console.error('[contact] Email provider error:', error.message);
      return {
        ok: false,
        status: 502,
        code: 'EMAIL_SERVICE_UNAVAILABLE',
        fallbackAvailable: true,
        message:
          'Direct web delivery is temporarily unavailable. Please use your email app below to send your message directly.',
      };
    }

    return { ok: true, id: data?.id };
  } catch (err) {
    console.error('[contact] Email delivery exception:', err);
    return {
      ok: false,
      status: 502,
      code: 'EMAIL_SERVICE_UNAVAILABLE',
      fallbackAvailable: true,
      message:
        'Direct web delivery is temporarily unavailable. Please use your email app below to send your message directly.',
    };
  }
}
