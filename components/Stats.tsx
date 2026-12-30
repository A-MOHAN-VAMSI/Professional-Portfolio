import Counter from "./Counter";
import Reveal from "./Reveal";
import { site } from "../lib/content";

export default function Stats() {
  return (
    <section className="border-y border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-line">
          {site.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-4xl font-medium tracking-tight md:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
