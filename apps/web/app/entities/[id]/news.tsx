import { directoryRequest } from "../../directory";
import { NewsFeed, type IntelligenceNews } from "./news-feed";

export async function CompanyNews({ id, csrf }: { id: string; csrf?: string }) {
  const response = await directoryRequest(`/api/v1/entities/${encodeURIComponent(id)}/news`);
  const news: IntelligenceNews | null = response?.ok ? await response.json() : null;
  return <NewsFeed key={id} initial={news} id={id} csrf={csrf} />;
}
