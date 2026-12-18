import Link from "next/link";
import { DeleteAccountForm } from "@/components/moderation/delete-account-form";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6">
      <h1 className="text-2xl font-bold tracking-tight">Cuenta</h1>

      <section className="flex flex-col gap-1 rounded-xl border bg-card p-5">
        <h2 className="font-semibold">Email</h2>
        <p className="text-sm text-muted-foreground">{user?.email ?? "—"}</p>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-destructive/30 bg-card p-5">
        <div>
          <h2 className="font-semibold text-destructive">Eliminar cuenta</h2>
          <p className="text-sm text-muted-foreground">
            Borra tu perfil y todos tus datos de forma permanente. Consulta la{" "}
            <Link href="/privacy" className="underline">Política de privacidad</Link>.
          </p>
        </div>
        <div>{user && <DeleteAccountForm userId={user.id} />}</div>
      </section>
    </main>
  );
}
