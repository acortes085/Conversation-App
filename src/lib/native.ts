import { Capacitor } from "@capacitor/core";

/** Esquema de enlace profundo de la app (debe coincidir con AndroidManifest.xml y con Supabase → Redirect URLs). */
export const NATIVE_SCHEME = "com.linguameet.app";
export const NATIVE_AUTH_REDIRECT = `${NATIVE_SCHEME}://auth/callback`;

/** true solo dentro de la app Android/iOS (Capacitor); false en el navegador y en el servidor. */
export function isNativeApp() {
  return Capacitor.isNativePlatform();
}

/** Dónde se guarda el destino (?next=) mientras el usuario está en el navegador del sistema. */
export const NEXT_STORAGE_KEY = "auth_next";
