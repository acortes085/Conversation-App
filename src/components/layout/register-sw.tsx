"use client";

import { useEffect } from "react";

/** Registra el service worker (necesario para que la app sea instalable). Solo en producción. */
export function RegisterSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch((e) => console.error("service worker:", e));
  }, []);
  return null;
}
