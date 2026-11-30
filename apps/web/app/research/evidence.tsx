"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, X } from "lucide-react";
import { Button } from "../ui/button";

export type ResearchSource = { id: number; title: string; url: string; excerpt: string; origin: string; retrieved_at: string; entity_id?: string; matched_terms?: string[] };
type Finding = { text: string; sources: number[] };

function originLabel(origin: string) {
  return ({
    directory: "Published directory",
    page: "Retrieved web page · lead to verify",
    news: "Google News · reporting to check",
    jobs: "Google Jobs · hiring signal",
    maps: "Google Maps · location lead",
    trends: "Google Trends · relative search interest",
    linkedin: "LinkedIn · self-reported profile",
    ai_reference: "Google AI Mode · linked lead",
  } as Record<string, string>)[origin] ?? "Search snippet · lead to verify";
}

export function ResearchEvidence({ findings, sources, projects, csrf }: {
  findings: Finding[]; sources: ResearchSource[]; projects: { id: string; name: string }[]; csrf: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState<ResearchSource>();
  const byId = new Map(sources.map((entry) => [entry.id, entry]));
  const groups = new Map<string, ResearchSource[]>();
  for (const entry of sources) {
    const key = entry.entity_id ? `entity:${entry.entity_id}` : `source:${entry.id}`;
    const group = groups.get(key) ?? [];
    group.push(entry);
    groups.set(key, group);
  }

  function inspect(entry: ResearchSource) {
    setSource(entry);
    dialog.current?.showModal();
  }

  return <div className="research-evidence-layout">
    <section className="research-answer" aria-labelledby="findings-title">
      <h2 id="findings-title">{findings.length ? "AI findings" : "No AI findings"}</h2>
      {findings.length ? <ol className="research-findings">{findings.map((finding, index) => <li key={index}>
        <p>{finding.text}</p>
        <div className="research-citations">{finding.sources.map((id) => {
          const entry = byId.get(id);
          return entry && <button key={id} type="button" className="research-citation" onClick={() => inspect(entry)} aria-label={`Inspect source ${id}: ${entry.title}`}>{id}</button>;
        })}</div>
      </li>)}</ol> : <p>{sources.length ? "No supported findings were generated. Review the evidence for possible leads." : "No supporting sources were found for this question."}</p>}
    </section>

    <details className="research-source-panel" open>
      <summary><BookOpen size={17} aria-hidden="true" /> Sources <span>{sources.length}</span><ChevronDown size={16} aria-hidden="true" /></summary>
      {sources.length ? <ol className="research-source-list">{[...groups.values()].map((entries) => <li key={entries[0].id}>
        {entries.length > 1 && <strong className="research-source-group">{entries[0].title}</strong>}
        {entries.map((entry) =>
        <button key={entry.id} type="button" onClick={() => inspect(entry)} aria-label={`Inspect evidence ${entry.id}: ${entry.title}`}>
          <small>{entry.id} · {originLabel(entry.origin)}</small>
          <strong>{entries.length > 1 ? entry.url.split("/")[2] || entry.title : entry.title}</strong>
        </button>)}
      </li>)}</ol> : <p>No sources for this run.</p>}
    </details>

    <dialog ref={dialog} className="discovery-preview research-source-drawer" aria-labelledby="active-source-title">
      <header><h2 id="active-source-title">Source {source?.id}</h2>
        <Button variant="ghost" aria-label="Close evidence" autoFocus onClick={() => dialog.current?.close()}><X size={20} /></Button>
      </header>
      {source && <>
        <p>{originLabel(source.origin)}</p>
        <h3>{source.title}</h3>
        <p>Retrieved <time dateTime={source.retrieved_at}>{source.retrieved_at.slice(0, 10)}</time></p>
        {source.excerpt && <blockquote>{source.excerpt}</blockquote>}
        {!!source.matched_terms?.length && <p>Matched terms: {source.matched_terms.join(", ")}</p>}
        <a href={source.url} target="_blank" rel="noreferrer">Visit original source <ArrowUpRight size={15} aria-hidden="true" /></a>
        {source.entity_id && <>
          <Link href={`/entities/${source.entity_id}`} onClick={() => dialog.current?.close()}>Open directory profile</Link>
          {projects.length > 0 && <form className="project-fields" action="/account-api/projects" method="post">
            <input type="hidden" name="csrf" value={csrf} /><input type="hidden" name="operation" value="shortlist" />
            <input type="hidden" name="entity_id" value={source.entity_id} />
            <label>Project <select name="project_id" required defaultValue="">
              <option value="" disabled>Choose a project</option>
              {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
            </select></label>
            <Button variant="secondary" type="submit">Add to shortlist</Button>
          </form>}
        </>}
      </>}
    </dialog>
  </div>;
}
