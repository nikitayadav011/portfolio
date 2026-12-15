import { Resend } from 'resend';
import { escapeHtml, type ValidatedContactPayload } from './validation.js';

export type EmailSendResult =
  | { ok: true; id?: string }
  | { ok: false; status: number; code: string; message: string };

export async function sendContactEmail(
  payload: ValidatedContactPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'The World of Nikkss <onboarding@resend.dev>';

  if (!apiKey || !recipient) {
    return {
      ok: false,
      status: 503,
      code: 'EMAIL_NOT_CONFIGURED',
      message:
        'Email delivery is not configured yet. Set RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL in your server .env file.',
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
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#030816; color:#eef5ff; padding:24px; border:1px solid #2d5399;">
          <p style="font-family:monospace; font-size:12px; letter-spacing:0.16em; color:#6bb8ff; margin:0 0 14px;">
            THE WORLD OF NIKKSS // NEW CONTACT TRANSMISSION
          </p>
          <p style="margin:6px 0;"><strong>Type:</strong> ${safeInquiryType}</p>
          <p style="margin:6px 0;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
          <p style="margin:6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:0; border-top:1px solid #1a3569; margin:16px 0;" />
          <div style="line-height:1.65; color:#cbdcf5;">${safeMessage}</div>
        </div>
      `,
      text: `New message via THE WORLD OF NIKKSS\n\nType: ${payload.inquiryType}\nFrom: ${payload.name} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}`,
    });

    if (error) {
      return {
        ok: false,
        status: 502,
        code: 'EMAIL_PROVIDER_ERROR',
        message: error.message || 'Email provider rejected the message.',
      };
    }

    return { ok: true, id: data?.id };
  } catch {
    return {
      ok: false,
      status: 502,
      code: 'EMAIL_PROVIDER_EXCEPTION',
      message: 'Failed to reach email delivery service. Please try again later.',
    };
  }
}
