import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Marquee from "../components/Marquee";
import Stats from "../components/Stats";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import ContactCta from "../components/ContactCta";
import { site } from "../lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-70" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
          />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-44">
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel>{site.hero.kicker}</SectionLabel>
                </Reveal>
                <Reveal delay={0.08}>
                  <h1 className="mt-7 text-[2.75rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
                    {site.hero.titleTop}
                    <br />
                    <span className="font-serif font-normal italic text-accent">
                      {site.hero.titleAccent}
                    </span>
                  </h1>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                    {site.hero.intro}
                  </p>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <Link
                      href="#work"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition hover:bg-accent"
                    >
                      View selected work
                      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href="/mail"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition hover:border-ink/40 hover:bg-white/5"
                    >
                      Get in touch
                    </Link>
                  </div>
                </Reveal>
                <Reveal delay={0.32}>
                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
                    <a href={`mailto:${site.email}`} className="transition hover:text-ink">
                      {site.email}
                    </a>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-ink"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-ink"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.2} className="lg:col-span-5">
                <div className="relative mx-auto w-full max-w-md">
                  <div
                    aria-hidden
                    className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(200,245,96,0.16),transparent_65%)] blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={site.avatar}
                        alt={`Portrait of ${site.name}`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 420px, 90vw"
                        className="object-cover object-center"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/10 to-transparent"
                      />
                    </div>
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink backdrop-blur">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                      {site.availability}
                    </div>
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                          Focus
                        </p>
                        <p className="mt-1 text-sm text-ink">GenAI · Automation · Web</p>
                      </div>
                      <span className="font-serif text-3xl italic leading-none text-accent">MV</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Marquee />

        <Stats />

        {/* About / What I do */}
        <section id="about" className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>About</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-6 text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                  I turn ideas into{" "}
                  <span className="font-serif font-normal italic text-accent">working systems.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                  {site.about.journey[0]}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <Link
                  href="/about"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  More about me
                  <ArrowUpRight className="size-4 text-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-line">
                {site.disciplines.map((item, i) => (
                  <Reveal key={item.title} delay={i * 0.08}>
                    <div className="grid gap-3 border-b border-line py-7 sm:grid-cols-12 sm:gap-6">
                      <span className="font-mono text-xs text-accent sm:col-span-1">{item.index}</span>
                      <h3 className="text-xl font-medium tracking-tight sm:col-span-4">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted sm:col-span-7">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="border-t border-line bg-surface/40">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
            <Reveal>
              <SectionLabel>Selected work</SectionLabel>
            </Reveal>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <Reveal delay={0.06}>
                <h2 className="text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                  Projects with{" "}
                  <span className="font-serif font-normal italic text-accent">purpose.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition hover:text-ink"
                >
                  All repositories
                  <ArrowUpRight className="size-4 text-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Reveal>
            </div>

            <div className="mt-14 space-y-6">
              {site.projects.map((project, i) => (
                <Reveal key={project.title} delay={0.05}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid overflow-hidden rounded-[1.5rem] border border-line bg-bg transition duration-300 hover:border-accent/40 lg:grid-cols-12"
                  >
                    <div
                      className={`relative min-h-[220px] overflow-hidden p-7 lg:col-span-5 lg:min-h-[300px] ${
                        i % 2 === 1 ? "lg:order-2" : ""
                      }`}
                      style={{ background: project.art }}
                    >
                      <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
                      <div className="relative flex h-full flex-col justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/70">
                          {project.category}
                        </span>
                        <span className="font-serif text-6xl italic leading-none text-ink/90">
                          0{i + 1}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-7 ${
                        i % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                          {project.summary}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                          View project
                          <ArrowUpRight className="size-4 text-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <SectionLabel>Stack</SectionLabel>
          </Reveal>
          <div className="mt-6 grid gap-12 lg:grid-cols-12">
            <Reveal delay={0.06} className="lg:col-span-4">
              <h2 className="text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                Tools I{" "}
                <span className="font-serif font-normal italic text-accent">think in.</span>
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
                A focused toolkit for building AI products end to end — from prototype to
                production.
              </p>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
              {site.stack.map((group, i) => (
                <Reveal key={group.label} delay={0.1 + i * 0.08}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                    {group.label}
                  </p>
                  <ul className="mt-4 border-t border-line">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between border-b border-line py-3.5 text-base text-ink"
                      >
                        {item}
                        <span className="h-1 w-1 rounded-full bg-accent/70" />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
