export const siteUrl = new URL(process.env.SITE_URL || "https://node0-1jz4.onrender.com");
export const indexable = { index: true, follow: true };
export const noIndex = { index: false, follow: true };

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}
