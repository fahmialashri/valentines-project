import data from "@/app/src/data/data.json";

export default function GalleryPanel() {
  const items = data.gallery.items;

  return (
    <div className="h-full overflow-y-auto">
      <div className="sticky top-0 z-10 border-b border-white/10 bg-neutral-950/80 backdrop-blur px-3 py-3">
        <p className="text-[11px] md:text-xs tracking-wide text-neutral-300">
          {data.gallery.leftPanelTitle}
        </p>
      </div>

      <div className="p-2 md:p-3 space-y-2 md:space-y-3">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
          >
            {it.type === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={it.src}
                alt={it.alt || "memory"}
                className="h-[160px] md:h-[220px] w-full object-cover"
                loading="lazy"
              />
            ) : (
              <video
                className="h-[160px] md:h-[220px] w-full object-cover"
                src={it.src}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
