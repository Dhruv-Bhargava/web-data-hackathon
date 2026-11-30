"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Bell, Bookmark, Building2, CalendarDays, ChartNoAxesColumn, Compass, FolderOpen, LayoutDashboard, PanelLeftClose, PanelLeftOpen, Search, Settings, Sparkles, X } from "lucide-react";
import { ThemeToggle } from "./ui/theme-toggle";

const workspace = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/discover", "Discover", Compass],
  ["/research", "AI Research", Sparkles],
  ["/projects", "Projects", FolderOpen],
  ["/bookmarks", "Bookmarks", Bookmark],
  ["/activity", "Activity", Bell],
] as const;
const ecosystem = [
  ["/discover?kind=event", "Events", CalendarDays],
  ["/entities/jaipur-startup-ecosystem", "Jaipur ecosystem", Building2],
  ["/analytics", "Analytics", ChartNoAxesColumn],
] as const;

export function AppShell({ children, publicHeader, publicFooter, theme, name, csrf }: {
  children: ReactNode; publicHeader: ReactNode; publicFooter: ReactNode; theme: "light" | "dark"; name: string; csrf: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const palette = useRef<HTMLDialogElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [kind, setKind] = useState("");
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<{ q: string; kind: string }[]>([]);
  const showShell = !["/", "/onboarding", "/login"].includes(pathname) && !pathname.startsWith("/login/");

  useEffect(() => {
    if (!showShell) return;
    function onShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !event.repeat) {
        event.preventDefault();
        if (!palette.current?.open) palette.current?.showModal();
      }
    }
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, [showShell]);

  if (!showShell) return <>{publicHeader}{children}{publicFooter}</>;

  const isEventList = pathname === "/discover" && searchParams.get("kind") === "event";
  const links = (items: typeof workspace | typeof ecosystem) => items.map(([href, label, Icon]) => {
    const active = href === "/discover" ? !isEventList && (pathname === href ||
      pathname.startsWith("/entities/") && pathname !== ecosystem[1][0])
      : href === pathname || (isEventList && href === ecosystem[0][0]);
    return <Link href={href} key={href} aria-current={active ? "page" : undefined} title={label}>
      <Icon size={17} aria-hidden="true" /><span>{label}</span>
    </Link>;
  });
  const current = [...workspace, ...ecosystem].find(([href]) => href === (isEventList ? ecosystem[0][0] : pathname))?.[1] ??
    ({ entities: "Profile", ecosystems: "Ecosystems", compare: "Compare", "claim-company": "Company claim" }[pathname.split("/")[1]] ?? "Workspace");

  return (
    <div className="app-shell" data-collapsed={collapsed}>
      <aside className="app-sidebar">
        <div className="app-brand">
          <Link className="wordmark" href="/" aria-label="NODE0 home">
            <Image src="/brand/node0-symbol.webp" alt="" width={28} height={28} unoptimized /><span>NODE0</span>
          </Link>
          <button className="app-collapse" type="button" title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed}
            aria-controls="workspace-nav" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>
        <nav className="app-nav" id="workspace-nav" aria-label="Workspace navigation">
          <p>Workspace</p>{links(workspace)}
          <p>Ecosystem</p>{links(ecosystem)}
        </nav>
        <div className="app-sidebar-footer">
          <span className="app-avatar" aria-hidden="true">{Array.from(name)[0]?.toUpperCase() || "N"}</span>
          <span>{name}</span>
          <ThemeToggle initialTheme={theme} />
        </div>
      </aside>

      <div className="app-body">
        <header className="app-topbar">
          <nav aria-label="Breadcrumb"><Link href="/dashboard">Workspace</Link><span aria-hidden="true">/</span><span aria-current="page">{current}</span></nav>
          <div className="app-topbar-actions">
            <button className="app-search-trigger" type="button" aria-keyshortcuts="Control+K Meta+K" onClick={() => palette.current?.showModal()}>
              <Search size={16} aria-hidden="true" /> Search <kbd>Ctrl / ⌘ K</kbd>
            </button>
            <details className="app-account-menu">
              <summary>Account</summary>
              <div>
                <Link href="/onboarding?next=%2Fdashboard" onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}><Settings size={16} aria-hidden="true" /> Preferences</Link>
                <form method="post" action="/account-api/sign-out">
                  <input type="hidden" name="csrf" value={csrf} /><button className="button-secondary" type="submit">Sign out</button>
                </form>
              </div>
            </details>
          </div>
        </header>
        {children}
        {publicFooter}
      </div>

      <dialog ref={palette} className="app-palette" aria-labelledby="palette-title">
        <div className="app-palette-heading">
          <h2 id="palette-title">Search NODE0</h2>
          <button type="button" className="app-collapse" aria-label="Close search" onClick={() => palette.current?.close()}><X size={20} /></button>
        </div>
        <form className="app-palette-form" action="/discover" onSubmit={(event) => {
          event.preventDefault();
          const q = query.trim();
          if (q) setRecentSearches((recent) => [{ q, kind }, ...recent.filter((item) =>
            item.q !== q || item.kind !== kind)].slice(0, 4));
          palette.current?.close();
          router.push("/discover?" + new URLSearchParams({ q, kind }));
        }}>
          <input type="search" name="q" aria-label="Search directory profiles" placeholder="Company, person, or sector" autoFocus value={query} maxLength={120} onChange={(event) => setQuery(event.target.value)} />
          <select name="kind" aria-label="Profile type" value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="">All profiles</option><option value="startup">Startups</option><option value="person">People</option>
            <option value="investor">Investors</option><option value="alumnus">Alumni</option><option value="event">Events</option>
          </select>
          <button type="submit">Search directory</button>
        </form>
        {!!recentSearches.length && <nav aria-label="Recent searches">
          <p>Recent searches</p>
          {recentSearches.map((entry) => {
            const query = new URLSearchParams(entry).toString();
            return <Link key={query} href={`/discover?${query}`} onClick={() => palette.current?.close()}>
              {entry.q}{entry.kind && ` · ${entry.kind}`}<ArrowUpRight size={16} aria-hidden="true" />
            </Link>;
          })}
        </nav>}
        <nav aria-label="Quick actions">
          {[["/projects", "Open projects"], ["/projects#new-project", "Create a project"], ["/research#new-research", "Start AI research"], ["/onboarding?next=%2Fdashboard", "Edit preferences"]].map(([href, label]) =>
            <Link key={href} href={href} onClick={() => palette.current?.close()}>{label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}
        </nav>
      </dialog>
    </div>
  );
}
