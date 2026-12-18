import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: `Eliminar cuenta · ${SITE_NAME}` };

/** Página pública que Google Play exige como enlace para solicitar el borrado de cuenta. */
export default function DeleteAccountInfoPage() {
  return (
    <LegalPage title="Eliminar tu cuenta">
      <p>Puedes eliminar tu cuenta de {SITE_NAME} y todos tus datos en cualquier momento:</p>
      <ol className="flex list-decimal flex-col gap-1 pl-5">
        <li>Inicia sesión en {SITE_NAME}.</li>
        <li>
          Ve a <Link href="/settings/account">Ajustes → Cuenta</Link>.
        </li>
        <li>Pulsa «Eliminar mi cuenta» y confirma escribiendo ELIMINAR.</li>
      </ol>

      <h2>Qué se elimina</h2>
      <ul>
        <li>Tu perfil, foto, idiomas e intereses.</li>
        <li>Tus mensajes, reseñas, favoritos, búsquedas guardadas y bloqueos.</li>
        <li>Tu acceso: no podrás recuperar la cuenta.</li>
      </ul>
      <p>
        La eliminación es inmediata y no se puede deshacer. Más detalles en la{" "}
        <Link href="/privacy">Política de privacidad</Link>.
      </p>

      {CONTACT_EMAIL && (
        <p>
          ¿No puedes entrar a tu cuenta? Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> desde
          el email con el que te registraste y la eliminaremos.
        </p>
      )}
    </LegalPage>
  );
}
