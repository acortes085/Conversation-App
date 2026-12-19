import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { NativeBridge } from "@/components/native/native-bridge";
import { RegisterSW } from "@/components/layout/register-sw";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "LinguaMeet · Intercambio de idiomas",
  description: "Practica idiomas con hablantes nativos, en persona o en línea.",
  applicationName: "LinguaMeet",
  icons: { icon: "/favicon.ico", apple: "/pwa-icon/180" },
  appleWebApp: { capable: true, title: "LinguaMeet", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#507cd3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={cn("font-sans", geist.variable)}>
      <body className={`${geist.variable} flex min-h-screen flex-col bg-background font-sans antialiased`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <RegisterSW />
        <NativeBridge />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
