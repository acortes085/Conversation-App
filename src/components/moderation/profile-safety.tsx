"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ban, Flag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";

const REASONS = [
  { value: "spam", label: "Spam o publicidad" },
  { value: "harassment", label: "Acoso o comportamiento abusivo" },
  { value: "inappropriate", label: "Contenido inapropiado o sexual" },
  { value: "fake", label: "Perfil falso o suplantación" },
  { value: "minor", label: "Parece menor de edad" },
  { value: "other", label: "Otro motivo" },
];

type Props = { userId: string; name: string; iBlocked: boolean };

export function ProfileSafety({ userId, name, iBlocked }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <ReportDialog userId={userId} name={name} />
      <BlockDialog userId={userId} name={name} iBlocked={iBlocked} />
    </div>
  );
}

function ReportDialog({ userId, name }: { userId: string; name: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    if (!reason) {
      toast.error("Elige un motivo.");
      return;
    }
    setBusy(true);
    const { error } = await createClient()
      .from("reports")
      .insert({ reported_id: userId, reason, details: details.trim() || null });
    setBusy(false);
    if (error) {
      console.error("reporte:", error);
      toast.error(
        error.code === "42P01" || error.code === "PGRST205"
          ? "Falta crear las tablas: ejecuta supabase/moderation.sql en Supabase."
          : `No se pudo enviar el reporte (${error.code ?? "error"}: ${error.message})`
      );
      return;
    }
    toast.success("Gracias. Hemos recibido tu reporte y lo revisaremos.");
    setOpen(false);
    setReason("");
    setDetails("");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" />}>
        <Flag className="size-4" /> Reportar
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reportar a {name}</DialogTitle>
          <DialogDescription>
            Cuéntanos qué ha pasado. La otra persona no sabrá que la has reportado.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="report-reason">Motivo</Label>
            <Select value={reason || null} items={REASONS} onValueChange={(v) => setReason(v ?? "")}>
              <SelectTrigger id="report-reason" className="w-full">
                <SelectValue placeholder="Elige un motivo" />
              </SelectTrigger>
              <SelectContent>
                {REASONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="report-details">Detalles (opcional)</Label>
            <Textarea
              id="report-details"
              value={details}
              maxLength={1000}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={send} disabled={busy} className="gap-2">
            {busy && <Loader2 className="size-4 animate-spin" />} Enviar reporte
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function BlockDialog({ userId, name, iBlocked }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    const supabase = createClient();
    const { error } = iBlocked
      ? await supabase.from("blocks").delete().eq("blocked_id", userId)
      : await supabase.from("blocks").insert({ blocked_id: userId });
    setBusy(false);

    if (error && error.code !== "23505") {
      console.error("bloqueo:", error);
      toast.error(
        error.code === "42P01" || error.code === "PGRST205"
          ? "Falta crear las tablas: ejecuta supabase/moderation.sql en Supabase."
          : `No se pudo completar la acción (${error.code ?? "error"}: ${error.message})`
      );
      return;
    }
    setOpen(false);
    toast.success(iBlocked ? "Usuario desbloqueado" : `Has bloqueado a ${name}`);
    if (iBlocked) router.refresh();
    else router.push("/search");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" />}>
        <Ban className="size-4" /> {iBlocked ? "Desbloquear" : "Bloquear"}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{iBlocked ? `¿Desbloquear a ${name}?` : `¿Bloquear a ${name}?`}</DialogTitle>
          <DialogDescription>
            {iBlocked
              ? "Podrá volver a aparecer en tus búsquedas y a escribirte."
              : "No aparecerá en tus búsquedas ni podréis escribiros. Puedes desbloquearla cuando quieras en Ajustes → Bloqueados."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button
            variant={iBlocked ? "default" : "destructive"}
            onClick={toggle}
            disabled={busy}
            className="gap-2"
          >
            {busy && <Loader2 className="size-4 animate-spin" />} {iBlocked ? "Desbloquear" : "Bloquear"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
