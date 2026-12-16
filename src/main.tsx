import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import "./i18n";
import * as Sentry from "@sentry/react";

// ---- Error tracking (only when DSN provided at build time) ----
const sentryDsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
if (sentryDsn && import.meta.env.PROD) {
  Sentry.init({
    dsn: sentryDsn,
    environment: import.meta.env.MODE,
    release: import.meta.env.VITE_RELEASE,
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1.0,
    integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
  });
}

// ---- Always clear stale PWA Service Workers & Workbox caches so every user sees the latest live deployment immediately ----
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  const SW_CLEANUP_FLAG = "tb_sw_cleanup_reloaded_v2";
  const hadController = !!navigator.serviceWorker.controller;

  Promise.all([
    navigator.serviceWorker.getRegistrations().then((registrations) =>
      Promise.all(registrations.map((reg) => reg.unregister())),
    ),
    "caches" in window
      ? caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      : Promise.resolve(),
  ])
    .then(([unregistered]) => {
      const removedAny = Array.isArray(unregistered) && unregistered.some(Boolean);
      if ((hadController || removedAny) && !sessionStorage.getItem(SW_CLEANUP_FLAG)) {
        sessionStorage.setItem(SW_CLEANUP_FLAG, "1");
        window.location.reload();
      }
    })
    .catch(() => {
      /* ignore cache cleanup errors */
    });
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);
