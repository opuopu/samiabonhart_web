// Password reset from the emailed link: checks done in the browser, and the one API call.

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

/** The shape of a reset token: 32 random bytes in base64url. Anything else is not sent to the API. */
export const looksLikeResetToken = (token: string | undefined | null): token is string =>
  typeof token === "string" && /^[A-Za-z0-9_-]{32,128}$/.test(token);

/** A message for the first problem with the two password fields, or null when they are fine. */
export function passwordProblem(password: string, confirm: string): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) return `Use ${PASSWORD_MIN_LENGTH} or more characters.`;
  if (password.length > PASSWORD_MAX_LENGTH) return `Use ${PASSWORD_MAX_LENGTH} characters or fewer.`;
  if (password !== confirm) return "The two passwords do not match.";
  return null;
}

export type ResetResult = { ok: true } | { ok: false; message: string; expired: boolean };

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

/** Sends the new password with the token from the link. Never throws. */
export async function submitPasswordReset(token: string, password: string, fetcher: typeof fetch = fetch): Promise<ResetResult> {
  try {
    const res = await fetcher(`${API}/auth/reset-password-with-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // No cookies and no referrer: the token goes in the body and nowhere else.
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      body: JSON.stringify({ token, password }),
    });
    if (res.ok) return { ok: true };
    if (res.status === 429) return { ok: false, expired: false, message: "Too many tries. Wait a few minutes and try again." };
    const body = (await res.json().catch(() => null)) as { message?: string; errorSources?: { path?: string; message?: string }[] } | null;
    const field = body?.errorSources?.[0];
    // A password the API refuses is something the person can fix; anything else about a 400 is the link.
    if (res.status === 400 && field?.path === "password" && field.message) return { ok: false, expired: false, message: field.message };
    if (res.status === 400) return { ok: false, expired: true, message: "This link is invalid or has expired." };
    return { ok: false, expired: false, message: "Something went wrong. Please try again." };
  } catch {
    return { ok: false, expired: false, message: "We could not reach Makora. Check your connection and try again." };
  }
}
