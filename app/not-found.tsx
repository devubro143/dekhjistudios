export default function NotFound() {
  return (
    <main id="main" className="wrap notfound">
      <p className="label">404 · Page not found</p>
      <h1>
        Wrong frame<em>.</em>
      </h1>
      <p>
        That link doesn’t exist or moved. Jump back to the studio homepage or
        explore our services and pricing.
      </p>
      <div className="actions">
        <a className="pill" href="/">
          Back to home
        </a>
        <a className="line" href="/pricing">
          See pricing
        </a>
      </div>
    </main>
  );
}
