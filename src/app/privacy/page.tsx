import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: `Política de privacidad · ${SITE_NAME}` };

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        Esta política explica qué datos recoge {SITE_NAME}, para qué los usamos y qué control tienes sobre ellos.
      </p>

      <h2>1. Datos que recogemos</h2>
      <ul>
        <li>
          <strong>Cuenta:</strong> email y, si entras con Google, tu nombre y foto de perfil.
        </li>
        <li>
          <strong>Perfil:</strong> nombre, foto, país, provincia, ciudad, zona horaria, género, año de nacimiento,
          biografía, intereses, idiomas y nivel, modalidad de práctica y apps de chat que usas. Estos datos son
          visibles para otros usuarios registrados.
        </li>
        <li>
          <strong>Actividad:</strong> mensajes, reseñas, favoritos, búsquedas guardadas, bloqueos y reportes, y la
          fecha de tu último acceso.
        </li>
        <li>
          <strong>Técnicos:</strong> cookies de sesión necesarias para mantenerte conectado.
        </li>
      </ul>
      <p>No recogemos tu ubicación GPS ni accedemos a tu agenda de contactos.</p>

      <h2>2. Para qué los usamos</h2>
      <ul>
        <li>Prestar el servicio: mostrar tu perfil, permitir búsquedas y conversaciones.</li>
        <li>Mantener la seguridad y moderar el contenido (bloqueos y reportes).</li>
        <li>Comunicarnos contigo sobre tu cuenta.</li>
      </ul>
      <p>No vendemos tus datos ni los usamos para publicidad.</p>

      <h2>3. Quién los procesa</h2>
      <p>Usamos proveedores que tratan datos por nuestra cuenta:</p>
      <ul>
        <li>
          <strong>Supabase:</strong> base de datos, autenticación y almacenamiento de fotos.
        </li>
        <li>
          <strong>Vercel:</strong> alojamiento de la aplicación.
        </li>
        <li>
          <strong>Google:</strong> solo si eliges iniciar sesión con Google.
        </li>
      </ul>
      <p>Estos proveedores pueden tratar datos fuera de tu país, con las garantías contractuales habituales.</p>

      <h2>4. Mensajes</h2>
      <p>
        Los mensajes se guardan en nuestros servidores para poder mostrártelos. <strong>No están cifrados de extremo a
        extremo</strong>; solo los participantes de la conversación pueden verlos en la aplicación, y el equipo
        administrador podría acceder a ellos únicamente para investigar un reporte o por obligación legal.
      </p>

      <h2>5. Cuánto tiempo los conservamos</h2>
      <p>
        Mientras tu cuenta esté activa. Si la eliminas, se borran tu perfil, fotos, mensajes, reseñas, favoritos y
        demás datos asociados. Podemos conservar durante un tiempo limitado lo imprescindible para cumplir
        obligaciones legales o resolver disputas.
      </p>

      <h2>6. Tus derechos</h2>
      <ul>
        <li>
          <strong>Acceder y rectificar:</strong> edita tus datos en <Link href="/settings/profile">Ajustes → Perfil</Link>.
        </li>
        <li>
          <strong>Eliminar:</strong> borra tu cuenta en <Link href="/settings/account">Ajustes → Cuenta</Link> o
          sigue las instrucciones en <Link href="/delete-account">Eliminar cuenta</Link>.
        </li>
        <li>Puedes pedir una copia de tus datos, oponerte a su tratamiento o presentar una reclamación ante la autoridad de protección de datos de tu país.</li>
      </ul>

      <h2>7. Menores</h2>
      <p>
        {SITE_NAME} es solo para mayores de 18 años. Si descubrimos una cuenta de un menor, la eliminaremos.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Solo usamos cookies técnicas necesarias para la sesión. No usamos cookies de publicidad ni de seguimiento de
        terceros.
      </p>

      <h2>9. Cambios</h2>
      <p>Si cambiamos esta política de forma relevante, te avisaremos en la aplicación.</p>

      {CONTACT_EMAIL && (
        <>
          <h2>10. Contacto</h2>
          <p>
            Para cualquier consulta sobre tus datos, escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </>
      )}
    </LegalPage>
  );
}
