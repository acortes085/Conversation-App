import type { CapacitorConfig } from "@capacitor/cli";

/**
 * La app necesita servidor (login con cookies, proxy.ts, páginas en servidor),
 * así que Capacitor no empaqueta la web: la app abre una URL.
 *
 * Por defecto apunta a la demo de Vercel. Para probar contra tu servidor local
 * desde el emulador de Android: CAP_SERVER_URL=http://10.0.2.2:3000 npm run cap:sync
 */
const url = process.env.CAP_SERVER_URL ?? "https://conversation-exchange-app.vercel.app";

const config: CapacitorConfig = {
  appId: "com.linguameet.app", // ¡No se puede cambiar una vez publicada en Google Play!
  appName: "LinguaMeet",
  webDir: "capacitor-www", // carpeta mínima obligatoria; el contenido real viene de server.url
  server: {
    url,
    cleartext: url.startsWith("http://"), // solo para desarrollo local
    androidScheme: "https",
  },
};

export default config;
