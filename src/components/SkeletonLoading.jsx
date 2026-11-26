// Komponen placeholder skeleton animasi saat data menu masih dalam proses pemuatan dari backend.
function SkeletonCard() {
  return (
    <article className="card skeleton-card" aria-hidden="true">
      <div className="card__media skeleton-box skeleton-media" />
      <div className="card__body">
        <div className="card__row">
          <div className="skeleton-box skeleton-title" />
          <div className="skeleton-box skeleton-price" />
        </div>
        <div className="skeleton-box skeleton-desc" />
      </div>
    </article>
  );
}

export default function SkeletonLoading({ count = 5 }) {
  return (
    // Render sejumlah kartu skeleton placeholder
    <div className="bakes__grid skeleton-grid" role="status" aria-label="Memuat menu">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
