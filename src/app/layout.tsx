import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/content/profile";

const BASE_URL = "https://yanivp.vercel.app"; // עדכן כשיהיה domain אמיתי

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${profile.nameHe} | ${profile.title}`,
    template: `%s | ${profile.nameHe}`,
  },
  description: profile.description,
  keywords: [
    "יניב פרצובסקי",
    "Yaniv Pertsovski",
    "ממנהל תשתיות מחשוב ורשתות",
    "אבטחת מידע",
    "Microsoft 365",
    "Fortinet",
    "VMware",
    "Active Directory",
    "PowerShell",
    "IT Infrastructure",
    "Cyber Security",
  ],
  authors: [{ name: profile.nameHe }],
  creator: profile.nameHe,
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: BASE_URL,
    siteName: `${profile.nameHe} | אתר אישי`,
    title: `${profile.nameHe} | ${profile.title}`,
    description: profile.description,
  },
  twitter: {
    card: "summary",
    title: `${profile.nameHe} | ${profile.title}`,
    description: profile.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className="h-full">
      <body
        className="min-h-full flex flex-col"
        style={{ background: "var(--bg)", color: "var(--fg)" }}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
