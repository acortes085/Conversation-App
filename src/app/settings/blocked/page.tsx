import { ShieldOff } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UnblockButton } from "@/components/moderation/unblock-button";
import { createClient } from "@/lib/supabase/server";

type Row = {
  blocked_id: string;
  profile: { id: string; full_name: string | null; avatar_url: string | null } | null;
};

export default async function BlockedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blocks")
    .select("blocked_id, profile:profiles!blocks_blocked_id_fkey(id, full_name, avatar_url)")
    .order("created_at", { ascending: false });
  const rows = (data ?? []) as unknown as Row[];

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Usuarios bloqueados</h1>
        <p className="text-sm text-muted-foreground">
          Las personas bloqueadas no aparecen en tus búsquedas y no pueden escribirte.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          No se pudo cargar la lista. Si acabas de añadir esta función, ejecuta <code>supabase/moderation.sql</code>{" "}
          en el SQL Editor de Supabase.
        </p>
      )}

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-12 text-center">
          <ShieldOff className="size-7 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No has bloqueado a nadie.</p>
        </div>
      ) : (
        <ul className="flex flex-col divide-y rounded-xl border bg-card">
          {rows.map((r) => (
            <li key={r.blocked_id} className="flex items-center gap-3 p-3 pl-4">
              <Avatar className="size-9">
                <AvatarImage src={r.profile?.avatar_url ?? undefined} alt="" />
                <AvatarFallback>{(r.profile?.full_name ?? "?").charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate font-medium">{r.profile?.full_name ?? "Usuario"}</span>
              <UnblockButton userId={r.blocked_id} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
