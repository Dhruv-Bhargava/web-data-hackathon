import { getAccount } from "../../account";
import { directoryRequest } from "../../directory";
import { CompanyAnalytics, type AnalyticsState } from "./company-analytics";

export async function CompanyAnalyticsSection({ id, name }: { id: string; name: string }) {
  const [response, account] = await Promise.all([
    directoryRequest(`/api/v1/entities/${encodeURIComponent(id)}/analytics`),
    getAccount().catch(() => null),
  ]);
  const initial: AnalyticsState | null = response?.ok ? await response.json() : null;
  if (!initial?.report && !initial?.configured) return null;
  return <CompanyAnalytics entityId={id} company={name} initial={initial} csrf={account?.csrf} />;
}
