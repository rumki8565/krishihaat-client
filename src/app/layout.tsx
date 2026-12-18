import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Toaster } from "@/components/ui/sonner";
import {
  LANGUAGE_COOKIE,
  isLanguage,
  type Language,
} from "@/i18n/dictionaries";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KrishiHaat | Farm-to-Home Harvest Pre-Order",
    template: "%s | KrishiHaat",
  },
  description:
    "Pre-order this season's harvest straight from verified farmer groups in Bangladesh.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): Promise<React.JSX.Element> {
  const cookieStore = await cookies();
  const saved: string | undefined = cookieStore.get(LANGUAGE_COOKIE)?.value;
  const language: Language = isLanguage(saved) ? saved : "en";

  return (
    <html lang={language} suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${hind.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <LanguageProvider initialLanguage={language}>
            {children}
            <Toaster richColors position="top-right" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
