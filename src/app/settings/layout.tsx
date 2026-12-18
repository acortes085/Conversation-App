import { SettingsNav } from "@/components/layout/settings-nav";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="mx-auto max-w-2xl px-4 pt-6">
        <SettingsNav />
      </div>
      {children}
    </>
  );
}
