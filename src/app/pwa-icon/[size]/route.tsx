import { ImageResponse } from "next/og";

const ALLOWED = new Set([180, 192, 512]);

/**
 * Icono de la app (PWA / Android / iOS) generado al vuelo.
 * Va a sangre (sin esquinas redondeadas) y con el dibujo dentro de la zona segura,
 * así sirve también como icono "maskable".
 */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size: raw } = await params;
  const size = Number(raw);
  if (!ALLOWED.has(size)) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#507cd3",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: size * 0.56,
            height: size * 0.56,
            borderRadius: size * 0.16,
            background: "#ffffff",
            color: "#3a63b4",
            fontSize: size * 0.4,
            fontWeight: 800,
            position: "relative",
          }}
        >
          L
          <div
            style={{
              position: "absolute",
              right: -size * 0.04,
              bottom: -size * 0.04,
              width: size * 0.2,
              height: size * 0.2,
              borderRadius: size,
              background: "#ffc107",
            }}
          />
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    }
  );
}
