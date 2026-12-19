"use client";

import { useEffect } from "react";
import { App } from "@capacitor/app";
import { Browser } from "@capacitor/browser";
import { NATIVE_AUTH_REDIRECT, NEXT_STORAGE_KEY, isNativeApp } from "@/lib/native";

/**
 * Solo actúa dentro de la app (Capacitor); en el navegador no hace nada.
 *
 * Vuelta del login con Google: el navegador del sistema termina en
 * com.linguameet.app://auth/callback?code=... y Android abre la app con ese enlace.
 * Aquí se pasa el código a /auth/callback, que lo canjea por la sesión.
 */
export function NativeBridge() {
  useEffect(() => {
    if (!isNativeApp()) return;

    const handle = App.addListener("appUrlOpen", ({ url }) => {
      if (!url.startsWith(NATIVE_AUTH_REDIRECT)) return;
      Browser.close().catch(() => {});

      // /auth/callback es una ruta de servidor: hace falta una navegación completa, no router.push
      const code = new URL(url).searchParams.get("code");
      if (!code) {
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/login?error=auth_failed");
        return;
      }
      const q = new URLSearchParams({ code });
      const next = localStorage.getItem(NEXT_STORAGE_KEY);
      if (next) q.set("next", next);
      localStorage.removeItem(NEXT_STORAGE_KEY);
      // El verificador PKCE está en las cookies de este WebView, así que el servidor puede canjear el código
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(`/auth/callback?${q.toString()}`);
    });

    return () => {
      handle.then((h) => h.remove()).catch(() => {});
    };
  }, []);

  return null;
}
