import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700"],
  preload: true,
  fallback: ["Georgia", "serif"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700"],
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "The Prager Group | Private Equity & Construction Lending",
    template: "%s | The Prager Group",
  },
  description:
    "The Prager Group is a private equity firm and construction lending platform offering strategic investment opportunities and flexible financing solutions.",
  keywords: [
    "private equity",
    "construction lending",
    "real estate financing",
    "investment",
    "bridge loans",
    "ground-up construction",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.classList.add('no-transitions');
              window.addEventListener('load', function() {
                document.fonts.ready.then(function() {
                  document.documentElement.classList.remove('no-transitions');
                  document.documentElement.classList.add('fonts-loaded');
                });
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-cream-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
