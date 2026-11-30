"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Entity } from "../directory";
import { Button } from "../ui/button";

export function DiscoveryResults({ items, view, projects, csrf }: {
  items: Entity[]; view: "table" | "cards"; projects: { id: string; name: string }[]; csrf?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const profile = items[index];
  const canSave = !!csrf && !!projects.length;

  function openPreview(index: number) {
    setIndex(index);
    dialog.current?.showModal();
  }

  function checkbox(item: Entity) {
    return canSave && <input type="checkbox" name="entity_id" value={item.id} aria-label={`Select ${item.name}`}
      checked={selected.includes(item.id)} onChange={(event) => setSelected((current) => event.target.checked
        ? [...current, item.id] : current.filter((id) => id !== item.id))} />;
  }

  function actions(item: Entity, index: number) {
    return <Button variant="secondary" size="compact" type="button" onClick={() => openPreview(index)} aria-label={`Preview ${item.name}`}>Preview</Button>;
  }

  return <>
    <form method="post" action="/account-api/projects" className="discovery-results">
      {canSave && <div className="discovery-selection">
        <input type="hidden" name="csrf" value={csrf} />
        <input type="hidden" name="operation" value="shortlist" />
        <span role="status">{selected.length} selected</span>
        <select name="project_id" aria-label="Destination project" required defaultValue="">
          <option value="" disabled>Choose project</option>
          {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
        </select>
        <Button type="submit" size="compact" disabled={!selected.length}>Add to project</Button>
      </div>}
      {csrf && !projects.length && <div className="discovery-selection">
        <Button asChild variant="secondary" size="compact"><Link href="/projects#new-project">Create a project</Link></Button>
        <p>Save profiles to a shortlist.</p>
      </div>}
      {view === "cards" ? <ul className="directory-list">
        {items.map((item, index) => <li key={item.id}>
          <small><span className="kind-label">{item.kind}</span>{[item.location, item.sector].filter(Boolean).map((label) => ` · ${label}`)}</small>
          <h2><Link prefetch={false} href={`/entities/${item.id}`}>{item.name}</Link></h2>
          <p>{item.summary}</p>
          {item.event_starts_on && <p><time dateTime={item.event_starts_on}>{item.event_starts_on}</time>
            {item.event_ends_on && item.event_ends_on !== item.event_starts_on && <> to <time dateTime={item.event_ends_on}>{item.event_ends_on}</time></>}</p>}
          <div className="discovery-result-actions">{checkbox(item)}{actions(item, index)}
            <Button asChild variant="secondary" size="compact"><Link prefetch={false} href={`/entities/${item.id}`} aria-label={`View profile: ${item.name}`}>View profile</Link></Button>
          </div>
        </li>)}
      </ul> : <div className="discovery-table-wrap" tabIndex={0} role="region" aria-label="Scrollable directory table">
        <table className="discovery-table">
          <caption className="visually-hidden">Published directory results</caption>
          <thead><tr>{canSave && <th scope="col">Select</th>}<th scope="col">Name</th><th scope="col">Type</th><th scope="col">Sector</th>
            <th scope="col">Location</th><th scope="col">Checked sources</th><th scope="col">Preview</th></tr></thead>
          <tbody>{items.map((item, index) => <tr key={item.id}>
            {canSave && <td>{checkbox(item)}</td>}
            <th scope="row"><Link prefetch={false} className="discovery-record-link" href={`/entities/${item.id}`}>
              <span>{item.name}</span><ArrowUpRight size={14} aria-hidden="true" />
            </Link>{item.event_starts_on && <small><time dateTime={item.event_starts_on}>{item.event_starts_on}</time></small>}</th>
            <td>{item.kind}</td><td>{item.sector || "—"}</td><td>{item.location || "—"}</td><td>{item.source_count ?? 0}</td><td>{actions(item, index)}</td>
          </tr>)}</tbody>
        </table>
      </div>}
    </form>
    <dialog ref={dialog} className="discovery-preview" aria-labelledby="preview-profile-title">
      <header><h2 id="preview-profile-title">{profile.name}</h2><Button variant="ghost" aria-label="Close preview" autoFocus onClick={() => dialog.current?.close()}><X size={20} /></Button></header>
      <p>{[profile.kind, profile.sector, profile.location].filter(Boolean).join(" · ")}</p>
      <p>{profile.summary}</p>
      <Button asChild variant="secondary"><Link href={`/entities/${profile.id}#evidence-heading`} onClick={() => dialog.current?.close()}>{profile.source_count ?? 0} checked sources</Link></Button>
      <Button asChild><Link href={`/entities/${profile.id}`} onClick={() => dialog.current?.close()}>Open full profile <ArrowUpRight size={16} aria-hidden="true" /></Link></Button>
      <footer>
        <Button variant="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft size={16} aria-hidden="true" /> Previous</Button>
        <span aria-live="polite">{index + 1} of {items.length}</span>
        <Button variant="secondary" disabled={index === items.length - 1} onClick={() => setIndex(index + 1)}>Next <ArrowRight size={16} aria-hidden="true" /></Button>
      </footer>
    </dialog>
  </>;
}
