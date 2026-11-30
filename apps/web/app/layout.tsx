import type { Metadata } from "next";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ArrowUpRight } from "lucide-react";
import { AppShell } from "./app-shell";
import { getAccount } from "./account";
import { Button } from "./ui/button";
import { noIndex, siteUrl } from "./seo";
import { ThemeToggle } from "./ui/theme-toggle";
import "./ui/tokens.css";
import "./styles.css";
import "./ui/components.css";
import "./experience.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: noIndex,
  title: { default: "NODE0 | Jaipur’s startup ecosystem", template: "%s | NODE0" },
  description: "Discover Jaipur’s startups, founders, investors, events and organisations. Explore profiles with published sources.",
  icons: { icon: { url: "/brand/node0-favicon.png", type: "image/png", sizes: "64x64" } },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [cookieStore, account] = await Promise.all([cookies(), getAccount().catch(() => null)]);
  const theme = cookieStore.get("node0_theme")?.value === "light" ? "light" : "dark";
  const publicHeader = (
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/">
              <Image src="/brand/node0-symbol.webp" alt="" width={34} height={34} unoptimized />
              NODE0
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/discover">Discover</Link>
              <Link href="/research">Research</Link>
              {account?.onboarding_pending ? <Link href="/onboarding">Finish setup</Link> : account ? <Link href="/projects">Projects</Link> : <>
                <Link href="/projects">Projects</Link>
                <Link className="nav-sign-in" href="/login">Sign in</Link>
                <Button asChild size="compact"><Link href="/onboarding">Get started <ArrowUpRight size={15} aria-hidden="true" /></Link></Button>
              </>}
              <ThemeToggle initialTheme={theme} />
            </nav>
          </div>
        </header>
  );
  const publicFooter = (
        <footer className="site-footer">
          <div className="shell footer-inner"><Link className="wordmark" href="/">NODE0</Link><span>Jaipur’s startup directory</span><Link href="/sitemap" prefetch={false}>Sitemap</Link></div>
        </footer>
  );
  return (
    <html lang="en" data-theme={theme} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {account && !account.onboarding_pending
          ? <AppShell theme={theme} name={account.profile?.name || "Your account"} csrf={account.csrf}
              publicHeader={publicHeader} publicFooter={publicFooter}>{children}</AppShell>
          : <>{publicHeader}{children}{publicFooter}</>}
      </body>
    </html>
  );
}
