import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Construction Lending",
  description:
    "The Prager Group provides flexible construction financing solutions including ground-up construction loans, bridge loans, and renovation financing.",
};

export default function LendingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
