/**
 * Single source of truth for the public canonical domain of TechBridge.
 * Override via VITE_SITE_URL in Vercel if a custom domain (e.g. https://techbridge.cm) is connected later.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://techbridge-platform-seven.vercel.app"
).replace(/\/$/, "");

export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");
