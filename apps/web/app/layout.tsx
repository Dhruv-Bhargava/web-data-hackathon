import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./styles.css";

export const metadata: Metadata = {
  title: "NODE0 | Jaipur startup directory",
  description: "Discover people, startups and organisations in Jaipur.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header><Link href="/">NODE0</Link><nav aria-label="Main navigation"><Link href="/discover">Discover</Link><Link href="/onboarding">Get started</Link></nav></header>
        {children}
      </body>
    </html>
  );
}
