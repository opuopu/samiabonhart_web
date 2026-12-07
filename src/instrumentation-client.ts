import * as Sentry from "@sentry/nextjs";

// Browser error reporting. Off unless NEXT_PUBLIC_SENTRY_DSN is set. No personal data is sent.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
