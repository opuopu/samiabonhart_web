"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { safeCheckoutUrl, studioApi, type ApiResult } from "@/lib/studio";

/** Loads one public resource. `reload` asks again without clearing what is on screen. */
export function useResource<T>(path: string | null) {
  const [result, setResult] = useState<ApiResult<T> | null>(
    path ? null : { ok: false, status: 404, message: "This link is not right." },
  );

  const reload = useCallback(async () => {
    if (!path) return null;
    const next = await studioApi<T>(path);
    // A failed refresh keeps the page that was already shown.
    setResult((prev) => (!next.ok && prev?.ok && next.status !== 404 ? prev : next));
    return next;
  }, [path]);

  useEffect(() => {
    let live = true;
    if (path) studioApi<T>(path).then((r) => live && setResult(r));
    return () => {
      live = false;
    };
  }, [path]);

  const retry = useCallback(() => {
    setResult(null);
    void reload();
  }, [reload]);

  return { result, reload, retry };
}

const POLL_MS = 2500;
const POLL_TRIES = 20;

/** Asks again every few seconds while `active`. `gaveUp` turns true after about a minute. */
export function usePoll(active: boolean, reload: () => Promise<unknown>) {
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (!active || tries >= POLL_TRIES) return;
    const timer = setTimeout(() => void reload().then(() => setTries((n) => n + 1)), POLL_MS);
    return () => clearTimeout(timer);
  }, [active, tries, reload]);
  return { gaveUp: tries >= POLL_TRIES, again: () => setTries(0) };
}

/** One action at a time. The lock is a ref, so a double click cannot get through before React redraws. */
export function useLock() {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const take = () => {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true);
    return true;
  };
  const release = useCallback(() => {
    lock.current = false;
    setBusy(false);
  }, []);
  // Coming back with the browser's back button restores the old page, still locked.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) release();
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [release]);
  return { busy, take, release };
}

/** Goes to Stripe Checkout and nowhere else. False when the address is not Stripe's. */
export function goToCheckout(url: unknown): boolean {
  const safe = safeCheckoutUrl(url);
  if (safe) window.location.assign(safe);
  return safe !== null;
}
