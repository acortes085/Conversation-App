import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export function Footer() {
  const link = "text-muted-foreground hover:text-foreground hover:underline";
  return (
    <footer className="mt-16 border-t bg-card/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row">
        <p className="text-muted-foreground">© {new Date().getFullYear()} {SITE_NAME}</p>
        <nav aria-label="Información legal" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <Link href="/terms" className={link}>Términos</Link>
          <Link href="/privacy" className={link}>Privacidad</Link>
          <Link href="/delete-account" className={link}>Eliminar cuenta</Link>
          {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`} className={link}>Contacto</a>}
        </nav>
      </div>
    </footer>
  );
}
