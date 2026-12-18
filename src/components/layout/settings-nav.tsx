"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/settings/profile", label: "Perfil" },
  { href: "/settings/blocked", label: "Bloqueados" },
  { href: "/settings/account", label: "Cuenta" },
];

export function SettingsNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Ajustes" className="flex gap-1 rounded-lg bg-muted p-1 text-sm">
      {ITEMS.map((i) => {
        const active = pathname === i.href;
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex-1 rounded-md px-3 py-1.5 text-center font-medium transition",
              active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
