import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Equity",
  description:
    "The Prager Group's private equity division focuses on strategic investments in growing companies with proven potential and experienced management teams.",
};

export default function PrivateEquityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
