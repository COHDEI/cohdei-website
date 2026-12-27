export function EarthFallback() {
  return (
    <div className="earth-fallback" data-earth="fallback">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/earth/earth-fallback.jpg"
        srcSet="/earth/earth-small.jpg 520w, /earth/earth-fallback.jpg 1000w"
        sizes="(max-width: 768px) 66vw, 35vw"
        width={1000}
        height={1000}
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
