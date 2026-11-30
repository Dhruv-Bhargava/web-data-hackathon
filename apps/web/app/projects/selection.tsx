"use client";

import Link from "next/link";
import { useState } from "react";
import type { Entity } from "../directory";
import { Button } from "../ui/button";

export function ProjectSelection({ id, csrf, items, columns }: {
  id: string; csrf: string; items: Pick<Entity, "id" | "name" | "kind">[]; columns: string[];
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [fields, setFields] = useState(columns.filter((field) => field !== "project_notes"));
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const companies = items.filter((item) => item.kind === "startup" && selected.includes(item.id));
  const query = new URLSearchParams({ id });
  fields.forEach((field) => query.append("column", field));
  selected.forEach((entity) => query.append("entity_id", entity));
  const url = "/account-api/project-export?" + query.toString();

  return <>
    <form className="project-fields" action="/account-api/projects" method="post">
      <input type="hidden" name="csrf" value={csrf} /><input type="hidden" name="project_id" value={id} />
      <input type="hidden" name="operation" value="remove" />
      <ul className="dash-list">{items.map((item) => <li key={item.id} className="workspace-list-row">
        <input type="checkbox" name="entity_id" value={item.id} aria-label={`Select ${item.name}`} checked={selected.includes(item.id)}
          onChange={(event) => {
            setPreview(null);
            setSelected(event.target.checked ? [...selected, item.id] : selected.filter((entry) => entry !== item.id));
          }} />
        <Link href={`/entities/${item.id}`}><span>{item.name}<small>{item.kind}</small></span></Link>
      </li>)}</ul>
      <p role="status">{selected.length} selected</p>
      <div className="form-actions">
        <Button type="submit" variant="secondary" disabled={!selected.length || selected.length > 20}>Remove selected</Button>
        {companies.length === 2 && selected.length === 2 && <Link href={`/compare?${new URLSearchParams({ left: companies[0].id, right: companies[1].id })}`}>Compare selected</Link>}
      </div>
      {selected.length > 20 && <p>Remove up to 20 profiles at a time.</p>}
    </form>
    <fieldset>
      <legend>CSV columns</legend>
      {columns.map((field) => <label className="choice" key={field}>
        <input type="checkbox" checked={fields.includes(field)} onChange={(event) => {
          setPreview(null);
          setFields(event.target.checked ? [...fields, field] : fields.filter((entry) => entry !== field));
        }} />{field.replaceAll("_", " ")}
      </label>)}
    </fieldset>
    <div className="form-actions">
      {fields.length > 0 && <Button asChild variant="secondary"><a href={url}>Download {selected.length ? "selected" : "all"} as CSV</a></Button>}
      <Button variant="secondary" disabled={!fields.length || loading} onClick={async () => {
        setLoading(true);
        try {
          const result = await fetch(url);
          if (!result.ok) throw new Error();
          setPreview((await result.text()).slice(0, 6000));
        } catch {
          setPreview("CSV preview is unavailable. Try again.");
        } finally {
          setLoading(false);
        }
      }}>{loading ? "Loading preview" : "Preview CSV"}</Button>
    </div>
    {preview !== null && <pre className="csv-preview" aria-label="CSV preview">{preview}</pre>}
  </>;
}
