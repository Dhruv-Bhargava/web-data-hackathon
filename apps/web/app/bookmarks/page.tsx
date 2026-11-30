import Link from "next/link";
import { redirect } from "next/navigation";
import { accountData, getAccount } from "../account";
import { Button } from "../ui/button";
import { Notice } from "../ui/notice";

type Bookmark = { id: string; name: string; kind: string; location: string };

export default async function Bookmarks({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const account = await getAccount();
  if (!account) redirect("/login");
  const [{ kind }, all] = await Promise.all([searchParams, accountData<Bookmark[]>("bookmarks").catch(() => null)]);
  const eventsOnly = kind === "event";
  const items = all?.filter((item) => !eventsOnly || item.kind === "event");
  return <main id="main-content" className="dashboard">
    <header className="dash-header"><div><h1>Bookmarks</h1><p>Your private collection of directory profiles.</p></div><Link href="/discover">Browse Discovery</Link></header>
    <nav className="category-tabs" aria-label="Bookmark category">
      <Link href="/bookmarks" aria-current={!eventsOnly ? "page" : undefined}>All bookmarks</Link>
      <Link href="/bookmarks?kind=event" aria-current={eventsOnly ? "page" : undefined}>Saved events</Link>
    </nav>
    {!items ? <Notice tone="error">Bookmarks are temporarily unavailable.</Notice> : items.length ? <ul className="dash-list">
      {items.map((item) => <li className="workspace-list-row" key={item.id}>
        <Link href={`/entities/${item.id}`}><span><strong>{item.name}</strong><small>{[item.kind, item.location].filter(Boolean).join(" · ")}</small></span></Link>
        <form action="/account-api/bookmarks" method="post">
          <input type="hidden" name="csrf" value={account.csrf} /><input type="hidden" name="operation" value="remove" />
          <input type="hidden" name="entity_id" value={item.id} />
          <Button type="submit" variant="secondary" size="compact" aria-label={`Remove ${item.name}`}>Remove</Button>
        </form>
      </li>)}
    </ul> : <p className="empty">{eventsOnly ? "Bookmark an event to see it here." : "Save a profile to see it here."}</p>}
  </main>;
}
