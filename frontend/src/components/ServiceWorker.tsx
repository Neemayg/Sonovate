"use client";

import { useEffect } from "react";

// Registers /sw.js in production builds only, so local development never
// serves stale pages from a cache.
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Installing as an app is optional; the site works without it.
    });
  }, []);
  return null;
}
