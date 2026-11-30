export default function DiscoverLoading() {
  return (
    <main id="main-content" className="directory-page" aria-busy="true">
      <h1>Discover Jaipur</h1>
      <p className="intro" role="status">Loading the directory…</p>
      <div className="directory-layout" aria-hidden="true">
        <div className="directory-skeleton" />
        <div className="directory-list">
          {Array.from({length: 4}, (_, index) => <div key={index} className="directory-skeleton" />)}
        </div>
      </div>
    </main>
  );
}
