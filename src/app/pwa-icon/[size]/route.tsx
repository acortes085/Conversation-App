import { ImageResponse } from "next/og";

const ALLOWED = new Set([180, 192, 512]);

/**
 * Icono de la web/PWA, generado al vuelo. Es el mismo dibujo que el icono de la app Android
 * (assets/icon-only.png): fondo azul a sangre, cuadrado blanco con una "L" y un punto amarillo.
 * Todo el dibujo queda dentro de la zona segura, así sirve también como icono "maskable".
 */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size: raw } = await params;
  const size = Number(raw);
  if (!ALLOWED.has(size)) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <svg width={size} height={size} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
        <rect width="1024" height="1024" fill="#507cd3" />
        <rect x="225" y="225" width="574" height="574" rx="164" fill="#ffffff" />
        <polygon points="402,340 477,340 477,598 598,598 598,673 402,673" fill="#3a63b4" />
        <circle cx="737.5" cy="737.5" r="102.5" fill="#ffc107" />
      </svg>
    ),
    {
      width: size,
      height: size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    }
  );
}
