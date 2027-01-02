import * as Sentry from "@sentry/nextjs";
import { isTokenPath } from "@/lib/studio";

// Browser error reporting. Off unless NEXT_PUBLIC_SENTRY_DSN is set. No personal data is sent.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

// Off on pages whose address holds a private token.
if (dsn && !isTokenPath(window.location.pathname)) {
  Sentry.init({
    dsn,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
