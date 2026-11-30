import type { Metadata } from "next";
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
        <header>NODE0</header>
        {children}
      </body>
    </html>
  );
}
