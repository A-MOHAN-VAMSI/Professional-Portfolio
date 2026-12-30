import { Download, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "../lib/content";

export default function ContactCta() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 text-center md:px-10 md:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            {site.cta.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl">
            {site.cta.title}{" "}
            <span className="font-serif font-normal italic text-accent">{site.cta.titleAccent}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
            {site.cta.text}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition hover:bg-accent"
            >
              <Mail className="size-4" />
              {site.email}
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition hover:border-ink/40 hover:bg-white/5"
            >
              <Download className="size-4" />
              Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
