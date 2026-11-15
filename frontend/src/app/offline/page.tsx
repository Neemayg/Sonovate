import type { Metadata } from "next";
import { BrandMark } from "@/components/Brand";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

// Shown by the service worker when a page cannot be loaded. Static: no account
// data, so it is safe to keep in the browser's cache.
export default function OfflinePage() {
  return (
    <main className="container narrow offline-page">
      <p className="offline-mark" aria-hidden="true">
        <BrandMark size={40} />
      </p>
      <h1>You&apos;re offline</h1>
      <p className="muted">
        Sonovate needs an internet connection to load your machines, upload recordings and run checks. Nothing you
        stored is lost.
      </p>
      <p>
        {/* A plain link forces a real page load once the connection is back. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full reload is intended here */}
        <a href="/machines" className="btn btn-primary">
          Try again
        </a>
      </p>
    </main>
  );
}
