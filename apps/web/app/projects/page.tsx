import Link from "next/link";
import { accountData, getAccount } from "../account";
import { directoryRequest, type Entity } from "../directory";

type Project = { id: string; name: string };
type Details = Project & {
  items: Pick<Entity, "id" | "name" | "kind">[];
  invitations: { id: string; recipient: string; subject: string; message: string; status: string }[];
};
const exportFields = ["name", "kind", "location", "sector", "summary", "sources"];
const states = ["draft", "sent", "accepted", "declined"];
const errors: Record<string, string> = {
  name: "Enter a project name of 2 to 120 characters.",
  entity: "Choose an available directory profile or a shortlisted person.",
  draft: "Enter an invitation subject and message.",
  status: "Choose a valid invitation status.",
};

export default async function Projects({ searchParams }: {
  searchParams: Promise<{ id?: string; error?: string }>;
}) {
  const account = await getAccount();
  const { id, error } = await searchParams;
  if (!account) return (
    <main id="main-content" className="account-page">
      <h1>Projects</h1><p>Sign in to keep private shortlists and manage invitation drafts.</p>
      <Link className="action-link" href="/login?next=%2Fprojects">Sign in to projects</Link>
    </main>
  );
  const [projects, project, directory] = await Promise.all([
    accountData<Project[]>("projects"),
    id ? accountData<Details>("projects", new URLSearchParams({ id })) : null,
    id ? directoryRequest("/api/v1/entities", new URLSearchParams({ limit: "100" })) : null,
  ]);
  const entities: Entity[] = directory?.ok ? (await directory.json()).items : [];
  const remaining = entities.filter((entity) => !project?.items.some((item) => item.id === entity.id));
  const people = project?.items.filter((item) => item.kind === "person") ?? [];

  function fields(operation: string) {
    return <>
      <input type="hidden" name="csrf" value={account?.csrf} />
      <input type="hidden" name="operation" value={operation} />
      {project && <input type="hidden" name="project_id" value={project.id} />}
    </>;
  }

  return (
    <main id="main-content" className="account-page">
      <h1>{project?.name ?? "Projects"}</h1>
      {error && errors[error] && <p role="alert">{errors[error]}</p>}
      {id && !project && <p className="empty">Project not found.</p>}
      {!project ? <>
        <form id="new-project" className="account-form" action="/account-api/projects" method="post">
          {fields("create")}
          <label>Project name <input name="name" required minLength={2} maxLength={120} /></label>
          <button>Create project</button>
        </form>
        {!!projects?.length && <ul className="research-items">{projects.map((item) => (
          <li key={item.id}><Link href={`/projects?id=${item.id}`}>{item.name}</Link></li>
        ))}</ul>}
      </> : <>
        <Link href="/projects">All projects</Link>
        <section className="account-form">
          <h2>Shortlist</h2>
          {project.items.length ? <ul className="research-items">{project.items.map((item) => (
            <li key={item.id}><Link href={`/entities/${item.id}`}>{item.name}</Link> · {item.kind}</li>
          ))}</ul> : <p>Add a published profile to start the shortlist.</p>}
          {remaining.length > 0 && <form className="project-fields" action="/account-api/projects" method="post">
            {fields("shortlist")}
            <label>Directory profile <select required name="entity_id">
              <option value="">Select a profile</option>
              {remaining.map((entity) => <option key={entity.id} value={entity.id}>{entity.name}</option>)}
            </select></label>
            <button>Add to shortlist</button>
          </form>}
          <form className="project-fields" action="/account-api/project-export">
            <input name="id" type="hidden" value={project.id} />
            <fieldset>
              <legend>CSV columns</legend>
              {exportFields.map((field) => <label key={field} className="choice">
                <input type="checkbox" name="column" value={field} defaultChecked />{field}
              </label>)}
            </fieldset>
            <button className="button-secondary">Download CSV</button>
          </form>
        </section>
        <section id="project-invitations" className="account-form">
          <h2>Invitations</h2>
          <p>Draft invitations here and record the status after you send them.</p>
          {people.length > 0 && <form className="project-fields" action="/account-api/projects" method="post">
            {fields("invite")}
            <label>Recipient <select name="entity_id" required>
              <option value="">Select a shortlisted person</option>
              {people.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
            </select></label>
            <label>Subject <input name="subject" required minLength={2} maxLength={160} /></label>
            <label>Message <textarea name="message" required minLength={2} maxLength={2500} rows={4} /></label>
            <button>Save invitation draft</button>
          </form>}
          {project.invitations.map((invite) => <article className="project-fields" key={invite.id}>
            <h3>{invite.subject}</h3><p>To {invite.recipient}</p><p className="invitation-message">{invite.message}</p>
            <form className="project-fields" action="/account-api/projects" method="post">
              {fields("status")}
              <input type="hidden" name="invitation_id" value={invite.id} />
              <label>Status <select name="status" defaultValue={invite.status}>
                {states.map((state) => <option key={state}>{state}</option>)}
              </select></label>
              <button className="button-secondary">Update status</button>
            </form>
          </article>)}
        </section>
      </>}
    </main>
  );
}
