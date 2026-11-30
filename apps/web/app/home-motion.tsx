"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const preference = matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let version = 0;
    let cleanup: (() => void) | undefined;

    async function syncMotion() {
      const current = ++version;
      cleanup?.();
      cleanup = undefined;
      if (!preference.matches) return;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (current !== version || !preference.matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        gsap.to(".hero-photo", {
          scale: 1.08, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.from(".home-directory", {
          y: 24, duration: 0.55, ease: "power2.out",
          scrollTrigger: { trigger: ".home-directory", start: "top 88%", once: true },
        });
      }, container);
      cleanup = () => context.revert();
    }

    function onChange() {
      void syncMotion().catch(() => {
        // The static layout remains available if an optional animation chunk fails.
      });
    }

    onChange();
    preference.addEventListener("change", onChange);
    return () => {
      version++;
      preference.removeEventListener("change", onChange);
      cleanup?.();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
