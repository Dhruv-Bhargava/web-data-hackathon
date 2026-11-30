import { directoryRequest } from "../../directory";
import { ProfileSourceLink } from "./source-link";

export async function CompanyNews({ id }: { id: string }) {
  const response = await directoryRequest(`/api/v1/entities/${encodeURIComponent(id)}/news`);
  const news: { items: { url: string; title: string; publisher: string; date: string }[]; updated_at: string | null } | null =
    response?.ok ? await response.json() : null;
  return <section className="profile-panel" aria-labelledby="company-news">
    <h2 id="company-news">Latest news</h2>
    {news?.updated_at && <p>Last checked <time dateTime={news.updated_at}>{news.updated_at.slice(0, 10)}</time></p>}
    {news?.items.length ? <ul className="profile-relations">
      {news.items.map((item) => <li key={item.url}>
        <ProfileSourceLink href={item.url}>{item.title}</ProfileSourceLink>
        <p>{[item.publisher, item.date].filter(Boolean).join(" · ")}</p>
      </li>)}
    </ul> : <p>{news ? "No matching coverage was found." : "News is temporarily unavailable. Try again shortly."}</p>}
  </section>;
}
