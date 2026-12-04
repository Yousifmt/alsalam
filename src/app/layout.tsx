import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Manrope, Readex_Pro, Sora } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/components/lang-context";
import { ScrollProgress } from "@/components/fx/scroll-progress";
import { PauseOffscreen } from "@/components/fx/pause-offscreen";
import { ScrollFlag } from "@/components/fx/scroll-flag";
import { SteppedAnimations } from "@/components/fx/stepped-animations";
import { FloatingWhatsApp } from "@/components/fx/floating-whatsapp";
import { PublicOnly } from "@/components/public-only";
import type { Lang } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const readex = Readex_Pro({ subsets: ["arabic", "latin"], variable: "--font-readex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Al-Salam Training Centre | CompTIA A+ & Security+ Training in Bahrain",
  description:
    "Globally recognized CompTIA A+ and Security+ certification training, in person at Al-Salam Training Centre in Al Seef, Bahrain. New batches every month.",
  openGraph: {
    title: "Al-Salam Training Centre",
    description: "Certified training that builds your career — CompTIA A+ & Security+ in Bahrain.",
    images: [{ url: "/images/logo.png" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060819",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Render the visitor's saved language on the server: no flash of the wrong language.
  const lang: Lang = (await cookies()).get("lang")?.value === "ar" ? "ar" : "en";

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={cn("dark", sora.variable, manrope.variable, readex.variable)}
      suppressHydrationWarning
    >
      {/* Extensions such as Grammarly add attributes to <body> before React loads; ignore those */}
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <LanguageProvider initialLang={lang}>
          <PublicOnly>
            <ScrollProgress />
            <Header />
          </PublicOnly>
          <PauseOffscreen />
          <ScrollFlag />
          <SteppedAnimations />
          <main className="flex-grow">{children}</main>
          <PublicOnly>
            <Footer />
          </PublicOnly>
          {/* On the registration form the floating button would cover the fields */}
          <PublicOnly alsoHideOn="/register">
            <FloatingWhatsApp />
          </PublicOnly>
          <Toaster />
        </LanguageProvider>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
