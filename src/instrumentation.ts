import * as Sentry from "@sentry/nextjs";

// Server and edge error reporting. Off unless NEXT_PUBLIC_SENTRY_DSN is set. No personal data is sent.
export async function register() {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
  });
}

export const onRequestError = Sentry.captureRequestError;
