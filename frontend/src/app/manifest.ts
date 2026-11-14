import type { MetadataRoute } from "next";

// Web app manifest (served at /manifest.webmanifest): lets phones and desktop
// browsers install Sonovate as an app that opens without browser chrome.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Sonovate — Acoustic Machine Monitoring",
    short_name: "Sonovate",
    description:
      "Compare new machine recordings with each machine's own normal sound. Research prototype, not a diagnosis.",
    start_url: "/machines",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#101112",
    theme_color: "#101112",
    categories: ["productivity", "utilities"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
    shortcuts: [
      { name: "Dashboard", url: "/machines", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Add machine", url: "/machines/new", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
