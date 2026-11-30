"use client";

import { ProfileSourceLink } from "./source-link";
import { useState } from "react";

export type GrowthEvent = {
  date: string; metric: string; description: string; amount: number | null;
  unit: string | null; url: string; source: string;
};

export function GrowthHistory({ events }: { events: GrowthEvent[] }) {
  const [filter, setFilter] = useState("");
  const metrics = [...new Set(events.map((event) => event.metric))];
  const visible = filter ? events.filter((event) => event.metric === filter) : events;
  const chartMetric = filter || metrics.find((metric) => events.filter((event) => event.metric === metric && event.amount !== null).length > 1);
  const numbers = events.filter((event) => event.metric === chartMetric && event.amount !== null);
  const comparable = numbers.length > 1 && new Set(numbers.map((event) => event.unit)).size === 1;
  const maximum = Math.max(1, ...numbers.map((event) => event.amount ?? 0));
  return <section className="profile-panel" aria-labelledby="growth-timeline">
    <h2 id="growth-timeline">Company evolution</h2>
    <label className="growth-filter">Show milestones <select value={filter} onChange={(event) => setFilter(event.target.value)}>
      <option value="">All milestones</option>
      {metrics.map((metric) => <option key={metric}>{metric}</option>)}
    </select></label>
    {comparable && <figure className="growth-chart">
      <figcaption>{chartMetric} · {numbers[0].unit}</figcaption>
      <ul className="analytics-bars">{numbers.map((event) => <li key={event.date + event.url}>
        <time dateTime={event.date}>{event.date}</time>
        <meter min={0} max={maximum} value={event.amount ?? 0} aria-label={`${event.date}: ${event.amount} ${event.unit}`} />
        <strong>{event.amount?.toLocaleString("en-IN")}</strong>
      </li>)}</ul>
    </figure>}
    <ol className="growth-timeline">{visible.map((event) => <li key={event.date + event.metric + event.url}>
      <time dateTime={event.date}>{event.date}</time><strong>{event.metric}</strong>
      <p>{event.description}</p><ProfileSourceLink href={event.url}>{event.source}</ProfileSourceLink>
    </li>)}</ol>
  </section>;
}
