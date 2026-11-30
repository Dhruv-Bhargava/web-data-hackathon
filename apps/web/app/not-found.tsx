import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "./ui/button";

export default function NotFound() {
  return (
    <main id="main-content" className="account-page">
      <section className="directory-heading not-found-panel" aria-labelledby="not-found-title">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 id="not-found-title">Lost in orbit</h1>
          <p className="intro">This link may have changed, or the page may no longer be available.</p>
          <div className="form-actions">
            <Button asChild><Link href="/discover"><Compass size={16} aria-hidden="true" /> Explore the directory</Link></Button>
            <Button asChild variant="secondary"><Link href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</Link></Button>
          </div>
        </div>
        <figure className="not-found-art">
          <video controls loop muted playsInline preload="none" aria-label="Floating astronaut animation"
            poster="https://media.giphy.com/media/5nkwQ6TSx9SgAHqtdi/200w_s.gif">
            <source src="https://media.giphy.com/media/5nkwQ6TSx9SgAHqtdi/200w.mp4" type="video/mp4" />
          </video>
          <figcaption><a href="https://giphy.com/gifs/space-nasa-cyberpunk-5nkwQ6TSx9SgAHqtdi">kotutohum on GIPHY</a></figcaption>
        </figure>
      </section>
    </main>
  );
}
