import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import "./ui/tokens.css";
import "./styles.css";
import "./ui/components.css";
import "./experience.css";

export const metadata: Metadata = {
  title: { default: "NODE0 | Jaipur’s startup ecosystem", template: "%s | NODE0" },
  description: "Discover Jaipur’s startups, founders, investors, events and organisations. Explore profiles with published sources.",
  icons: { icon: "/brand/node0-mark.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/">
              <Image src="/brand/node0-mark.svg" alt="" width={34} height={34} />
              NODE0
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/discover">Discover</Link>
              <Link href="/research">Research</Link>
              <Link href="/projects">Projects</Link>
              <Link className="nav-sign-in" href="/login">Sign in</Link>
              <Link className="nav-account" href="/onboarding">Get started <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner"><Link className="wordmark" href="/">NODE0</Link><span>Jaipur’s startup directory</span></div>
        </footer>
      </body>
    </html>
  );
}
