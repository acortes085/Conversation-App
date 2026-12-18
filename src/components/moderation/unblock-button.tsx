"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function UnblockButton({ userId }: { userId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function unblock() {
    setBusy(true);
    const { error } = await createClient().from("blocks").delete().eq("blocked_id", userId);
    if (error) {
      console.error("bloqueos:", error);
      toast.error(`No se pudo desbloquear (${error.code ?? "error"}: ${error.message})`);
      setBusy(false);
      return;
    }
    toast.success("Usuario desbloqueado");
    router.refresh();
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={unblock} disabled={busy}>
      Desbloquear
    </Button>
  );
}
