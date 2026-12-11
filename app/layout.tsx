import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { AppNav } from "@/components/app-nav";
import { AppProviders } from "@/components/app-providers";
import { hasDatabase } from "@/lib/db";
import { getSeedRecs } from "@/lib/seed";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const themeBoot = `(function(){try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Rec Inbox",
  description: "The inbox for movies your friends told you to watch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body
        className={`${nunito.variable} ${fredoka.variable} font-sans antialiased`}
      >
        <AppProviders seedRecs={getSeedRecs()} hasDatabase={hasDatabase()}>
          <AppNav />
          <main className="mx-auto max-w-[720px] px-6 py-10 md:px-8 md:py-12">
            {children}
          </main>
        </AppProviders>
      </body>
    </html>
  );
}
