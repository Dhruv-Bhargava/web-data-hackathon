export default function Loading() {
  return <main id="main-content" className="dashboard" aria-busy="true">
    <p role="status">Loading…</p>
    <div className="route-loading" aria-hidden="true">
      <div className="directory-skeleton" /><div className="directory-skeleton" />
    </div>
  </main>;
}
