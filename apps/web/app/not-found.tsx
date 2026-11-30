import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="account-page">
      <h1>Page not found</h1>
      <p>This page may have moved or the profile may no longer be public.</p>
      <Link className="action-link" href="/discover">Browse the directory</Link>
    </main>
  );
}
