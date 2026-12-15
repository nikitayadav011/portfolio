import { worldConfig } from '../data/worldConfig';
import type { ContactSubmission } from '../types/world';

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  code?: string;
  fallbackAvailable?: boolean;
}

/**
 * Submits the contact form payload to the secure backend API (`/api/contact`).
 * Never fakes a success state — only returns `ok: true` when the server confirms email delivery.
 */
export async function submitContactInquiry(
  payload: ContactSubmission
): Promise<ContactApiResponse> {
  const response = await fetch(worldConfig.connect.contactApiEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: Partial<ContactApiResponse> = {};
  try {
    data = (await response.json()) as Partial<ContactApiResponse>;
  } catch {
    data = {};
  }

  if (!response.ok || data.ok !== true) {
    return {
      ok: false,
      code: data.code,
      fallbackAvailable:
        typeof data.fallbackAvailable === 'boolean'
          ? data.fallbackAvailable
          : response.status >= 500,
      message:
        data.message ||
        'Direct web delivery is temporarily unavailable. Please try again or use your email app below.',
    };
  }

  return {
    ok: true,
    message: data.message || 'Your message has been delivered successfully.',
  };
}
