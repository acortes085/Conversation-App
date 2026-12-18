import { LEGAL_UPDATED } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <article className="flex flex-col gap-4 rounded-xl border bg-card p-6 text-sm leading-relaxed sm:p-8 [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1 [&_a]:text-primary [&_a]:underline">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">Última actualización: {LEGAL_UPDATED}</p>
        {children}
      </article>
    </main>
  );
}
