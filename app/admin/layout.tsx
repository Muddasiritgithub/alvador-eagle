import type { Metadata } from "next";

// The admin area must never appear in search results.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin | Alvador Eagle" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-paper-soft">{children}</div>;
}
