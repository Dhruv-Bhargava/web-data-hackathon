import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAccount } from "../../account";

export default async function Ecosystem({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const account = await getAccount();
  if (!account) redirect("/onboarding");
  const ecosystem = account.ecosystems.find((item) => item.id === id);
  if (!ecosystem) notFound();

  return (
    <main id="main-content" className="profile-page">
      <Link href="/">Back to workspace</Link>
      <h1>{ecosystem.name}</h1>
      <section className="account-form">
        <h2>About this ecosystem</h2>
        <p>{ecosystem.description || "No description has been added."}</p>
        <p>Private workspace</p>
      </section>
      <nav aria-label="Ecosystem tools" className="account-actions">
        <Link href="/entities/jaipur-startup-ecosystem">Explore Jaipur’s ecosystem</Link>
        <Link href="/discover?kind=event">Discover events</Link>
        <Link href="/projects">Open projects</Link>
      </nav>
    </main>
  );
}
