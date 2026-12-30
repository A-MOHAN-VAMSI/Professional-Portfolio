import Link from "next/link";
import { site } from "../lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl italic text-ink">Mohan Vamsi</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {site.role}. Building AI systems, automation and modern web experiences.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Navigate</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#work" className="text-ink/80 transition hover:text-accent">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-ink/80 transition hover:text-accent">
                  About
                </Link>
              </li>
              <li>
                <Link href="/mail" className="text-ink/80 transition hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink/80 transition hover:text-accent"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink/80 transition hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink/80 transition hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:flex-row sm:items-center">
          <p>© 2026 Mohan Vamsi</p>
          <Link href="/" className="transition hover:text-ink">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
