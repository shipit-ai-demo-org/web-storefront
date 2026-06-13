export default function TrackingLoading() {
  return (
    <section className="tracking-page" aria-busy="true">
      <h1>Track your shipment</h1>
      <article className="shipment-card shipment-card--skeleton">
        <header>
          <span className="tracking-number skeleton-line" />
          <span className="status-badge skeleton-line" />
        </header>
        <dl>
          <dt>From</dt>
          <dd className="skeleton-line" />
          <dt>To</dt>
          <dd className="skeleton-line" />
          <dt>Estimated delivery</dt>
          <dd className="skeleton-line" />
        </dl>
        <p className="visually-hidden">Loading shipment details…</p>
      </article>
    </section>
  );
}
