import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Stats from "../../components/Stats";
import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import ContactCta from "../../components/ContactCta";
import { site } from "../../lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mohan Vamsi — AI engineer and full-stack developer building intelligent digital experiences.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-line">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-60" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-48 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
          />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-10 md:pb-20 md:pt-44">
            <Reveal>
              <SectionLabel>About</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 max-w-4xl text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl">
                {site.about.headline}{" "}
                <span className="font-serif font-normal italic text-accent">
                  {site.about.headlineAccent}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
                {site.about.intro}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Journey */}
        <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-sm">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={site.avatar}
                      alt={`Portrait of ${site.name}`}
                      fill
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/10 to-transparent"
                    />
                  </div>
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        {site.role}
                      </p>
                      <p className="mt-1 text-sm text-ink">{site.name}</p>
                    </div>
                    <span className="font-serif text-3xl italic leading-none text-accent">MV</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel>My journey</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-6 text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                  From curiosity to{" "}
                  <span className="font-serif font-normal italic text-accent">craft.</span>
                </h2>
              </Reveal>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
                {site.about.journey.map((paragraph, i) => (
                  <Reveal key={i} delay={0.1 + i * 0.06}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.24}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:bg-accent"
                  >
                    Download resume
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/40 hover:bg-white/5"
                  >
                    GitHub ↗
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Stats />

        {/* Experience & Education */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel>Experience</SectionLabel>
              </Reveal>
              <div className="mt-6 border-t border-line">
                {site.experience.map((item, i) => (
                  <Reveal key={item.title} delay={0.05 + i * 0.06}>
                    <div className="grid gap-3 border-b border-line py-6 sm:grid-cols-12 sm:gap-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent sm:col-span-3">
                        {item.period}
                      </span>
                      <div className="sm:col-span-9">
                        <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
                        <p className="mt-1 font-mono text-xs text-muted">{item.org}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>Education</SectionLabel>
              </Reveal>
              <div className="mt-6 border-t border-line">
                {site.education.map((item, i) => (
                  <Reveal key={item.title} delay={0.05 + i * 0.06}>
                    <div className="border-b border-line py-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                        {item.period}
                      </span>
                      <h3 className="mt-3 text-lg font-medium tracking-tight">{item.title}</h3>
                      <p className="mt-1 font-mono text-xs text-muted">{item.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="border-t border-line bg-surface/40">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
            <Reveal>
              <SectionLabel>Certifications</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 max-w-2xl text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                Learning,{" "}
                <span className="font-serif font-normal italic text-accent">proven.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {site.certifications.map((cert, i) => (
                <Reveal key={cert.name} delay={i * 0.05}>
                  <div className="flex h-full flex-col justify-between gap-8 rounded-[1.5rem] border border-line bg-bg p-6 transition hover:border-accent/40">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                        {cert.year}
                      </span>
                      <h3 className="mt-4 text-lg font-medium leading-snug tracking-tight">
                        {cert.name}
                      </h3>
                    </div>
                    <p className="font-mono text-xs text-muted">{cert.issuer}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Focus areas */}
        <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <SectionLabel>What I focus on</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-6 max-w-2xl text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
              Three lanes,{" "}
              <span className="font-serif font-normal italic text-accent">one goal.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {site.disciplines.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-[1.5rem] border border-line bg-surface/60 p-7 transition hover:border-accent/40">
                  <span className="font-mono text-xs text-accent">{item.index}</span>
                  <h3 className="mt-10 text-xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
