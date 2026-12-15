export const ALLOWED_INQUIRY_TYPES = [
  'Job Opportunity',
  'Freelance Project',
  'Collaboration',
  'General Inquiry',
] as const;

export type ValidInquiryType = (typeof ALLOWED_INQUIRY_TYPES)[number];

export interface ValidatedContactPayload {
  name: string;
  email: string;
  subject: string;
  inquiryType: ValidInquiryType;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false; status: number; code: string; message: string };

const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_BODY',
      message: 'Request body must be a JSON object.',
    };
  }

  const record = body as Record<string, unknown>;

  // Honeypot spam protection
  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return {
      ok: false,
      status: 400,
      code: 'SPAM_DETECTED',
      message: 'Submission rejected by spam protection.',
    };
  }

  const name = typeof record.name === 'string' ? stripHeaderBreaks(record.name) : '';
  const email = typeof record.email === 'string' ? stripHeaderBreaks(record.email).toLowerCase() : '';
  const subject = typeof record.subject === 'string' ? stripHeaderBreaks(record.subject) : '';
  const rawInquiry =
    typeof record.inquiryType === 'string' ? stripHeaderBreaks(record.inquiryType) : 'General Inquiry';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  const inquiryType = ALLOWED_INQUIRY_TYPES.includes(rawInquiry as ValidInquiryType)
    ? (rawInquiry as ValidInquiryType)
    : null;

  if (!inquiryType) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_INQUIRY_TYPE',
      message: 'Please select a valid inquiry category.',
    };
  }

  if (name.length < 2 || name.length > 100) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_NAME',
      message: 'Name must be between 2 and 100 characters.',
    };
  }

  if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_EMAIL',
      message: 'Please provide a valid email address.',
    };
  }

  if (subject.length < 2 || subject.length > 150) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_SUBJECT',
      message: 'Subject must be between 2 and 150 characters.',
    };
  }

  if (message.length < 10 || message.length > 4000) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_MESSAGE',
      message: 'Message must be between 10 and 4000 characters.',
    };
  }

  return {
    ok: true,
    data: { name, email, subject, inquiryType, message },
  };
}
