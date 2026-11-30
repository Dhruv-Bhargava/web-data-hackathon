import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function ProfileSourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="profile-source-link" href={href} rel="noreferrer">
    <span>{children}</span><ArrowUpRight size={14} aria-hidden="true" />
  </a>;
}
