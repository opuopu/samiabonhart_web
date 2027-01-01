import * as Sentry from "@sentry/nextjs";
import { isTokenPath } from "@/lib/studio";

// Server and edge error reporting. Off unless NEXT_PUBLIC_SENTRY_DSN is set. No personal data is sent.
export async function register() {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
  });
}

// A failed request on a private link is not reported, so the token never leaves us.
export const onRequestError: typeof Sentry.captureRequestError = (...args) => {
  if (!isTokenPath(args[1].path)) Sentry.captureRequestError(...args);
};
