"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import "./company-analytics.css";

type Evidence = {
  checked_on?: string | null; id: number; title: string; url: string; publisher: string; published: string; retrieved_at: string;
};

type Observation = {
  kind: string; company: string; label: string; detail: string; period: string | null;
  value: number | null; unit: string | null; amount: string; investors: string[]; source: number; quote: string;
};

type Report = { updated_at: string; sources: Evidence[]; records: Observation[] };
export type AnalyticsState = { configured: boolean; report: Report | null };
type Point = { name: string; value: number; source: number; time?: number };

const metrics = [
  ["funding", "Total funding"], ["revenue", "Revenue"], ["valuation", "Valuation"],
  ["employees", "Employees"], ["growth", "YoY revenue growth"], ["markets", "Countries served"],
] as const;
const colors = ["var(--accent)", "#b98467", "#808da9", "#669f94", "#9b87ac", "#be9a5e"];
const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });
const compareMetrics = metrics.filter(([key]) => key !== "valuation");

function latest(rows: Observation[], kind: string, unit?: string) {
  return rows.filter(row => row.kind === kind && row.value !== null && (!unit || row.unit === unit))
    .sort((a, b) => (b.period ?? "").localeCompare(a.period ?? ""))[0];
}

function startOfPeriod(period: string) {
  return period.length === 4 ? period + "-01-01" : period.length === 7 ? period + "-01" : period;
}

function endOfPeriod(period: string) {
  if (period.length === 4) return period + "-12-31";
  if (period.length === 7) return new Date(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(5, 7)), 0))
    .toISOString().slice(0, 10);
  return period;
}

function Citation({ source, quote }: { source?: Evidence; quote?: string }) {
  if (!source) return null;
  const date = source.checked_on || source.retrieved_at;
  return <span className="analytics-cite">
    <a href={source.url} title={quote || source.title}>{source.publisher || source.title}</a>
    <span> · {source.checked_on ? "Checked" : "Retrieved"} <time dateTime={date}>{date.slice(0, 10)}</time></span>
  </span>;
}

function Chart({
  title, type, points, unit, insight, sources, note, accessibleRows,
}: {
  title: string; type: "area" | "line" | "bar" | "pie" | "radar"; points: Point[]; unit?: string;
  insight?: Observation; sources: Map<number, Evidence>; note?: string;
  accessibleRows?: { name: string; value: string; source: number }[];
}) {
  const gradient = useId();
  const format = (value: number) => `${number.format(value)}${unit === "%" ? "%" : unit ? ` ${unit}` : ""}`;
  const margin = { top: 14, right: 18, bottom: 8, left: 8 };
  const timeAxis = type === "area" || type === "line";
  const tickDate = (value: number) => new Date(value).toISOString().slice(0, 10);
  const tooltip = <Tooltip
    labelFormatter={(value, payload) => timeAxis && typeof value === "number" ?
      payload[0]?.payload.name ?? tickDate(value) : value}
    contentStyle={{ background: "var(--surface)", borderColor: "var(--control)", color: "var(--ink)" }}
    labelStyle={{ color: "var(--ink)" }} itemStyle={{ color: "var(--ink)" }}
    formatter={(value) => typeof value === "number" ? format(value) : String(value ?? "")}
  />;
  const grid = <CartesianGrid stroke="var(--line)" vertical={false} />;
  const axisStyle = { fill: "var(--muted)", fontSize: 11 };
  const x = timeAxis
    ? <XAxis dataKey="time" type="number" scale="time" domain={["dataMin", "dataMax"]}
      tickFormatter={tickDate} tick={axisStyle} minTickGap={55} />
    : <XAxis dataKey="name" tick={axisStyle} minTickGap={20} />;
  const y = <YAxis width={51} tickFormatter={value => compact.format(value)} tick={{ fill: "var(--muted)", fontSize: 11 }} />;
  const plots: Record<typeof type, ReactNode> = {
    area: <AreaChart data={points} margin={margin} accessibilityLayer>
      <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.42} />
        <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.04} />
      </linearGradient></defs>
      {grid}{x}{y}{tooltip}
      <Area name={title} dataKey="value" strokeWidth={2} stroke="var(--accent)" fill={`url(#${gradient})`} isAnimationActive={false} />
    </AreaChart>,
    line: <LineChart data={points} margin={margin} accessibilityLayer>{grid}{x}{y}{tooltip}
      <Line name={title} dataKey="value" strokeWidth={2} stroke="var(--accent)" isAnimationActive={false} />
    </LineChart>,
    bar: <BarChart data={points} margin={margin} accessibilityLayer>{grid}{x}{y}{tooltip}
      <Bar name={title} dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
    </BarChart>,
    pie: <PieChart accessibilityLayer>{tooltip}
      <Pie data={points} nameKey="name" dataKey="value" innerRadius="48%" outerRadius="76%" isAnimationActive={false}>
        {points.map((point, i) => <Cell key={point.name} fill={colors[i % colors.length]} />)}
      </Pie>
    </PieChart>,
    radar: <RadarChart data={points} outerRadius="63%" accessibilityLayer>
      <PolarGrid stroke="var(--line)" />
      <PolarAngleAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 10 }} />
      {tooltip}<Radar name="Relative position" dataKey="value" stroke="var(--accent)" fill="var(--accent)"
        fillOpacity={0.3} isAnimationActive={false} />
    </RadarChart>,
  };
  const rows = accessibleRows ?? points.map(point => ({ ...point, value: format(point.value) }));
  return <article className="analytics-panel">
    <h3>{title}</h3>
    {note && <p className="analytics-muted">{note}</p>}
    {points.length > 0 ? <>
      <div className="analytics-plot"><ResponsiveContainer width="100%" height="100%" minWidth={0}>
        {plots[type]}
      </ResponsiveContainer></div>
      {type === "pie" && <ul className="analytics-legend">{points.map((point, i) => <li key={point.name}>
        <span style={{ background: colors[i % colors.length] }} />{point.name}
      </li>)}</ul>}
    </> : <p className="analytics-empty">Insufficient reported data for this view.</p>}
    {rows.length > 0 && <details>
      <summary>Chart data and sources</summary>
      <ul className="analytics-data">{rows.map((row, i) => <li key={i}>
        <strong>{row.name}</strong> · {row.value}
        {sources.has(row.source) && <> · <Citation source={sources.get(row.source)} /></>}
      </li>)}</ul>
    </details>}
    {points.length > 0 && insight?.detail && <p className="analytics-insight">
      <strong>Gemini analysis</strong> {insight.detail} <Citation source={sources.get(insight.source)} quote={insight.quote} />
    </p>}
  </article>;
}

function EvidenceList({ rows, sources, empty }: { rows: Observation[]; sources: Map<number, Evidence>; empty: string }) {
  if (!rows.length) return <p className="analytics-muted">{empty}</p>;
  return <ol className="analytics-timeline">{rows.map((row, i) => <li key={i}>
    <details>
      <summary><span>{row.period ?? "Date unavailable"}</span> {row.label}{row.amount && ` · ${row.amount}`}</summary>
      {!!row.investors.length && <p>Investors: {row.investors.join(", ")}</p>}
      {row.detail && <p>{row.detail}</p>}
      <blockquote>{row.quote}</blockquote>
      <Citation source={sources.get(row.source)} />
    </details>
  </li>)}</ol>;
}

export function CompanyAnalytics({ entityId, company, initial, csrf }: {
  entityId: string; company: string; initial: AnalyticsState | null; csrf?: string;
}) {
  const [report, setReport] = useState(initial?.report ?? null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("");
  const [selectedPeers, setSelectedPeers] = useState<string[] | null>(null);
  const [trendMetric, setTrendMetric] = useState("employees");
  const [comparison, setComparison] = useState("funding");
  const [selectedComparisonUnit, setSelectedComparisonUnit] = useState("");

  async function refresh() {
    if (!csrf || loading) return;
    setLoading(true);
    setError("");
    setMessage("Collecting and analysing public sources…");
    try {
      const response = await fetch("/account-api/refresh-company-analytics", {
        method: "POST",
        body: new URLSearchParams({ entity_id: entityId, csrf }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !Array.isArray(result?.records)) {
        setError(typeof result?.detail === "string" ? result.detail : "Could not refresh company analytics.");
        setMessage("");
        return;
      }
      setMessage(result.updated_at === report?.updated_at ? "Showing the latest cached report." : "Company analytics updated.");
      setReport(result);
    } catch {
      setError("Could not reach company analytics. Try again shortly.");
      setMessage("");
    } finally {
      setLoading(false);
    }
  }

  const records = report?.records ?? [];
  const sources = new Map(report?.sources.map(source => [source.id, source]));
  const primary = records.filter(row => row.company === company);
  const historic = primary.filter(row => !from && !to || row.period
    && (!from || endOfPeriod(row.period) >= from) && (!to || startOfPeriod(row.period) <= to));
  const byDate = (a: Observation, b: Observation) => (a.period ?? "").localeCompare(b.period ?? "");
  const rounds = historic.filter(row => row.kind === "round").sort(byDate);
  const latestRound = primary.filter(row => row.kind === "round" && row.period).sort(byDate).at(-1);
  const currencies = [...new Set(rounds.flatMap(row => row.unit && row.period ? [row.unit] : []))];
  const currency = currencies.includes(selectedCurrency) ? selectedCurrency : currencies[0];
  const funded = rounds.filter(row => row.unit === currency && row.value !== null && row.period);
  const roundPoints = funded.map(row => ({
    name: `${row.label} · ${row.period ?? "Undated"}`, value: row.value!, source: row.source,
  }));
  let total = 0;
  const cumulative = funded.map(row => ({
    name: row.period!, value: total += row.value!, source: row.source, time: Date.parse(startOfPeriod(row.period!)),
  }));
  const byStage = new Map<string, Point>();
  for (const row of funded) {
    const previous = byStage.get(row.label);
    byStage.set(row.label, { name: row.label, value: (previous?.value ?? 0) + row.value!, source: row.source });
  }
  const trendRows = historic.filter(row => row.kind === trendMetric && row.period && row.value !== null).sort(byDate);
  const trendUnit = trendRows.at(-1)?.unit ?? undefined;
  const trend = trendRows.filter(row => row.unit === trendUnit).map(row => ({
    name: row.period!, value: row.value!, source: row.source, time: Date.parse(startOfPeriod(row.period!)),
  }));
  const peers = records.filter(row => row.kind === "competitor" && row.company !== company).slice(0, 8);
  const names = [company, ...peers.filter(row => selectedPeers === null || selectedPeers.includes(row.company)).map(row => row.company)];
  const compared = records.filter(row => names.includes(row.company));
  const units = [...new Set(compared.filter(row => row.kind === comparison).flatMap(row => row.unit ? [row.unit] : []))];
  const comparisonUnit = units.includes(selectedComparisonUnit) ? selectedComparisonUnit : units[0];
  const comparisonRows = names.map(name => ({ name, row: latest(compared.filter(row => row.company === name), comparison, comparisonUnit) }));
  const comparisonPoints = comparisonRows.flatMap(({ name, row }) => row ? [{ name, value: row.value!, source: row.source }] : []);
  const radarInputs: { name: string; value: string; source: number }[] = [];
  const radar = compareMetrics.flatMap(([kind, label]) => {
    const own = latest(primary, kind);
    if (!own) return [];
    const comparable = names.slice(1).flatMap(name => {
      const peer = latest(compared.filter(row => row.company === name), kind, own.unit ?? undefined);
      return peer ? [peer] : [];
    });
    if (!comparable.length) return [];
    radarInputs.push(...[own, ...comparable].map(row => ({
      name: `${label} · ${row.company}`, value: [row.amount, row.period].filter(Boolean).join(" · "), source: row.source,
    })));
    // Percentile rank maps unlike units onto a common scale without model-generated scores.
    const position = 100 * comparable.reduce((sum, row) =>
      sum + (own.value! > row.value! ? 1 : own.value === row.value ? 0.5 : 0), 0) / comparable.length;
    return [{ name: label, value: position, source: own.source }];
  });
  const insight = (kind: string) => primary.find(row => row.kind === kind && row.detail);
  const developments = historic.filter(row => ["acquisition", "partnership", "expansion", "launch"].includes(row.kind)).sort((a, b) => byDate(b, a));

  return <section className="company-analytics" aria-labelledby="analytics-heading" aria-busy={loading}>
    <header className="analytics-header">
      <div>
        <h2 id="analytics-heading">Company analytics &amp; funding</h2>
        {report && <p className="analytics-muted">Updated <time dateTime={report.updated_at}>
          {report.updated_at.slice(0, 10)}</time> · {report.sources.length} sources</p>}
      </div>
      {initial?.configured && (csrf
        ? <button type="button" className="action-link button-secondary" onClick={refresh} disabled={loading}>
          {loading ? "Refreshing…" : report ? "Refresh analytics" : "Generate analytics"}
        </button>
        : <Link href="/login" className="action-link button-secondary">Sign in to refresh</Link>)}
    </header>
    {message && <p role="status">{message}</p>}
    {error && <p role="alert">{error}</p>}
    {!initial && <p>Company analytics is temporarily unavailable.</p>}
    {initial && !initial.configured && <p className="analytics-muted">Live analytics requires configured Scrapingdog and Gemini providers.</p>}
    {!report && initial?.configured && <p className="analytics-muted">No report has been collected for {company}.</p>}
    {report && <>
      <dl className="analytics-kpis">{metrics.map(([kind, label]) => {
        const row = latest(primary, kind);
        return <div key={kind}><dt>{label}</dt><dd>{row?.amount ?? "Unavailable"}</dd>
          {row && <dd className="analytics-kpi-source">{row.period && <>{row.period} · </>}<Citation source={sources.get(row.source)} quote={row.quote} /></dd>}
        </div>;
      })}</dl>
      <p className="analytics-muted">Latest reported investment stage: {latestRound?.label ?? "Unavailable"}
        {latestRound && <> · <Citation source={sources.get(latestRound.source)} quote={latestRound.quote} /></>}</p>

      <div className="analytics-controls">
        <label>History from<input type="date" value={from} max={to || undefined} onChange={event => setFrom(event.target.value)} /></label>
        <label>History to<input type="date" value={to} min={from || undefined} onChange={event => setTo(event.target.value)} /></label>
        {(from || to) && <button type="button" className="button-secondary" onClick={() => { setFrom(""); setTo(""); }}>Clear dates</button>}
        {currencies.length > 1 && <label>Funding currency<select value={currency} onChange={event => setSelectedCurrency(event.target.value)}>
          {currencies.map(unit => <option key={unit}>{unit}</option>)}
        </select></label>}
        <label>Trend metric<select value={trendMetric} onChange={event => setTrendMetric(event.target.value)}>
          <option value="employees">Workforce</option><option value="growth">YoY revenue growth</option><option value="revenue">Revenue</option>
        </select></label>
      </div>
      <div className="analytics-grid">
        <Chart title="Funding by round" type="bar" points={roundPoints} unit={currency} sources={sources} insight={insight("round_chart")} />
        <Chart title="Cumulative disclosed funding" type="area" points={cumulative} unit={currency} sources={sources}
          note="Running sum of dated rounds in the selected window and currency." insight={insight("cumulative_chart")} />
        <Chart title="Funding distribution by stage" type="pie" points={[...byStage.values()]} unit={currency} sources={sources}
          accessibleRows={funded.map(row => ({ name: row.label, source: row.source, value: row.amount }))} insight={insight("distribution_chart")} />
        <Chart title="Historical company trends" type="line" points={trend.length >= 2 ? trend : []} unit={trendUnit}
          sources={sources} insight={insight("trend_chart")} />
      </div>

      <div className="analytics-grid">
        <article className="analytics-panel"><h3>Funding timeline</h3>
          <EvidenceList rows={[...rounds].reverse()} sources={sources} empty="No funding rounds in this view." /></article>
        <article className="analytics-panel"><h3>Company developments</h3>
          <EvidenceList rows={developments} sources={sources} empty="No acquisitions, partnerships, expansions or launches in this view." /></article>
      </div>
      <article className="analytics-panel"><h3>Funding news</h3>
        <EvidenceList rows={historic.filter(row => row.kind === "news")} sources={sources} empty="No company-specific funding news was extracted in this view." />
        {report.sources.some(source => source.published && !from && !to) && <details>
          <summary>News search results</summary>
          <ul className="analytics-data">{report.sources.filter(source => source.published).map(source => <li key={source.id}>
            {source.title} · {source.published} at retrieval · <Citation source={source} />
          </li>)}</ul>
        </details>}
      </article>

      <section className="analytics-comparison" aria-labelledby="comparison-heading">
        <h3 id="comparison-heading">Competitor comparison</h3>
        {peers.length === 0 ? <p className="analytics-muted">No relevant competitors were supported by the collected sources.</p> : <>
          <fieldset className="analytics-peers"><legend>Companies in comparison</legend>
            <span>{company}</span>
            {peers.map(peer => <label key={peer.company}><input type="checkbox" checked={names.includes(peer.company)}
              onChange={event => setSelectedPeers(event.target.checked
                ? [...names.slice(1), peer.company] : names.slice(1).filter(name => name !== peer.company))} />
              <span>{peer.company}{peer.detail && <small>{peer.detail}</small>}<small><Citation source={sources.get(peer.source)} quote={peer.quote} /></small></span>
            </label>)}
          </fieldset>
          <div className="analytics-controls">
            <label>Compare by<select value={comparison} onChange={event => { setComparison(event.target.value); setSelectedComparisonUnit(""); }}>
              {compareMetrics.map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
            </select></label>
            {units.length > 1 && <label>Comparison unit<select value={comparisonUnit} onChange={event => setSelectedComparisonUnit(event.target.value)}>
              {units.map(unit => <option key={unit}>{unit}</option>)}
            </select></label>}
          </div>
          <div className="analytics-grid">
            <Chart title={compareMetrics.find(([kind]) => kind === comparison)?.[1] ?? "Comparison"}
              type="bar" points={comparisonPoints.length >= 2 ? comparisonPoints : []} unit={comparisonUnit}
              sources={sources} insight={insight("comparison_chart")} note="Latest available observations for each company. Reporting periods can differ."
              accessibleRows={comparisonRows.map(({ name, row }) => ({
                name, value: row ? [row.amount, row.period].filter(Boolean).join(" · ") : "Unavailable", source: row?.source ?? 0,
              }))} />
            <Chart title="Performance across business dimensions" type="radar" points={radar.length >= 3 ? radar : []}
              unit="%" sources={sources} note="Percentile versus selected peers on each reported dimension. Ties count as half."
              accessibleRows={radarInputs} insight={insight("radar_chart")} />
          </div>
        </>}
        <h3>Gemini SWOT analysis</h3>
        <div className="analytics-grid">{[["strength", "Strengths"], ["weakness", "Weaknesses"],
          ["opportunity", "Opportunities"], ["threat", "Threats and risks"]].map(([kind, label]) => (
          <article className="analytics-panel" key={kind}><h4>{label}</h4>
            <EvidenceList rows={records.filter(row => names.includes(row.company) && row.kind === kind && row.detail)
              .map(row => ({ ...row, label: `${row.company} · ${row.label}` }))}
              sources={sources} empty="No supported assessment." /></article>
        ))}</div>
      </section>
    </>}
  </section>;
}
