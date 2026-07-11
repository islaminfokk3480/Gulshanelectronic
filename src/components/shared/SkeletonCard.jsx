/**
 * SkeletonCard — animated loading placeholder for product cards
 */
export default function SkeletonCard() {
  return (
    <div className="premium-card overflow-hidden" aria-hidden="true">
      {/* Image placeholder */}
      <div className="skeleton-box w-full" style={{ height: '230px' }} />
      
      {/* Content placeholders */}
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="skeleton-box h-3 w-16 rounded-full" />
          <div className="skeleton-box h-3 w-10 rounded-full" />
        </div>
        <div className="skeleton-box h-4 w-full rounded-lg" />
        <div className="skeleton-box h-4 w-3/4 rounded-lg" />
        <div className="flex items-center gap-2 pt-1">
          <div className="skeleton-box h-5 w-24 rounded-lg" />
          <div className="skeleton-box h-4 w-16 rounded-lg" />
        </div>
        <div className="flex gap-2 pt-1">
          <div className="skeleton-box h-10 flex-1 rounded-xl" />
          <div className="skeleton-box h-10 w-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/**
 * SkeletonGrid — renders N skeleton cards in a grid
 */
export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="products-grid">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
