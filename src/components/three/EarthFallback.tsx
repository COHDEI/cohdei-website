export function EarthFallback() {
  return (
    <div className="earth-fallback" data-earth="fallback">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/earth/earth-fallback.jpg"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
