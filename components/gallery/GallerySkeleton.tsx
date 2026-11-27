export function GallerySkeleton({ count = 9 }: { count?: number }) {
  const heights = ["h-64", "h-80", "h-56", "h-72", "h-60", "h-84"];
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`skeleton mb-4 w-full break-inside-avoid rounded-xl ${heights[i % heights.length]}`}
        />
      ))}
    </div>
  );
}
