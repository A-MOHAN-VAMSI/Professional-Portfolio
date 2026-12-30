import { site } from "../lib/content";

export default function Marquee() {
  return (
    <div className="relative flex overflow-hidden border-y border-line bg-surface/30 py-5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center gap-10 pr-10"
          >
            {site.marquee.map((item) => (
              <span key={item} className="flex items-center gap-10">
                <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-muted">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent"
      />
    </div>
  );
}
