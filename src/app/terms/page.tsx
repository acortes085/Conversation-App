import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: `Términos de servicio · ${SITE_NAME}` };

export default function TermsPage() {
  return (
    <LegalPage title="Términos de servicio">
      <p>
        Al crear una cuenta o usar {SITE_NAME} aceptas estos términos. Si no estás de acuerdo, no uses el servicio.
      </p>

      <h2>1. Qué es {SITE_NAME}</h2>
      <p>
        {SITE_NAME} es una plataforma para encontrar personas con quien practicar idiomas, en persona o en línea.
        No organizamos los encuentros ni somos parte de la relación entre usuarios.
      </p>

      <h2>2. Requisitos</h2>
      <ul>
        <li>Debes tener al menos 18 años.</li>
        <li>La información de tu perfil debe ser verdadera y estar actualizada.</li>
        <li>Solo puedes tener una cuenta y eres responsable de mantenerla segura.</li>
      </ul>

      <h2>3. Conducta</h2>
      <p>Está prohibido:</p>
      <ul>
        <li>Acosar, amenazar, discriminar o enviar contenido sexual, violento u ofensivo.</li>
        <li>Suplantar a otra persona o crear perfiles falsos.</li>
        <li>Enviar spam, publicidad no solicitada o intentar estafar a otros usuarios.</li>
        <li>Usar el servicio para fines de citas o contenido sexual, o con menores de edad.</li>
        <li>Intentar acceder a datos de otros usuarios o alterar el funcionamiento del servicio.</li>
      </ul>

      <h2>4. Contenido que publicas</h2>
      <p>
        Eres responsable de lo que escribes (perfil, mensajes y reseñas). Nos concedes permiso para almacenarlo y
        mostrarlo a otros usuarios con el único fin de prestar el servicio. Las reseñas deben reflejar una experiencia real.
      </p>

      <h2>5. Moderación, bloqueos y denuncias</h2>
      <p>
        Puedes <strong>bloquear</strong> o <strong>reportar</strong> a cualquier usuario desde su perfil. Revisaremos
        los reportes y podemos retirar contenido, suspender o eliminar cuentas que incumplan estos términos, sin
        previo aviso en casos graves.
      </p>

      <h2>6. Seguridad en encuentros presenciales</h2>
      <p>
        Si quedas con alguien en persona, hazlo en un lugar público, avisa a alguien de confianza y ten cuidado con
        compartir datos personales. No podemos verificar la identidad ni las intenciones de los usuarios y no nos
        hacemos responsables de lo que ocurra en los encuentros.
      </p>

      <h2>7. Cuenta y baja</h2>
      <p>
        Puedes eliminar tu cuenta en cualquier momento desde{" "}
        <Link href="/settings/account">Ajustes → Cuenta</Link>. Al hacerlo se borran tu perfil, mensajes, reseñas y
        demás datos asociados, tal como se explica en la <Link href="/privacy">Política de privacidad</Link>.
      </p>

      <h2>8. Disponibilidad y responsabilidad</h2>
      <p>
        El servicio se ofrece “tal cual”, sin garantía de que esté siempre disponible o libre de errores. En la
        medida que permita la ley, no somos responsables de daños derivados del uso del servicio ni de la conducta
        de otros usuarios.
      </p>

      <h2>9. Cambios</h2>
      <p>
        Podemos actualizar estos términos. Si el cambio es importante, te avisaremos en la aplicación. Seguir usando
        el servicio tras el cambio implica aceptarlo.
      </p>

      {CONTACT_EMAIL && (
        <>
          <h2>10. Contacto</h2>
          <p>
            Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </>
      )}
    </LegalPage>
  );
}
