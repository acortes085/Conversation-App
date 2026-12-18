"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

const CONFIRM_WORD = "ELIMINAR";

export function DeleteAccountForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (text.trim().toUpperCase() !== CONFIRM_WORD || busy) return;
    setBusy(true);
    const supabase = createClient();

    // 1) Fotos del bucket "avatars" (la API de Storage es la única vía soportada para borrarlas)
    const { data: files } = await supabase.storage.from("avatars").list(userId);
    if (files?.length) {
      await supabase.storage.from("avatars").remove(files.map((f) => `${userId}/${f.name}`));
    }

    // 2) Cuenta y datos asociados (en cascada)
    const { error } = await supabase.rpc("delete_my_account");
    if (error) {
      console.error("borrar cuenta:", error);
      toast.error(
        error.code === "PGRST202" || error.code === "42883"
          ? "Falta una función en la base de datos: ejecuta supabase/moderation.sql en Supabase."
          : `No se pudo eliminar la cuenta (${error.code ?? "error"}: ${error.message})`
      );
      setBusy(false);
      return;
    }

    await supabase.auth.signOut();
    toast.success("Tu cuenta se ha eliminado.");
    router.replace("/");
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
      <DialogTrigger render={<Button variant="destructive" className="gap-2" />}>
        <Trash2 className="size-4" /> Eliminar mi cuenta
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Eliminar tu cuenta?</DialogTitle>
          <DialogDescription>
            Se borrarán para siempre tu perfil, fotos, mensajes, reseñas y favoritos. No se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirm-delete">
            Escribe <strong>{CONFIRM_WORD}</strong> para confirmar
          </Label>
          <Input
            id="confirm-delete"
            value={text}
            autoComplete="off"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && remove()}
          />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)} disabled={busy}>Cancelar</Button>
          <Button
            variant="destructive"
            onClick={remove}
            disabled={busy || text.trim().toUpperCase() !== CONFIRM_WORD}
            className="gap-2"
          >
            {busy && <Loader2 className="size-4 animate-spin" />} Eliminar definitivamente
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
