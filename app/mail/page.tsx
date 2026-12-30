import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import ContactForm from "../../components/ContactForm";
import { site } from "../../lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Mohan Vamsi — AI engineer and full-stack developer.",
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "@A-MOHAN-VAMSI", href: site.github },
  { label: "LinkedIn", value: "Akula Mohan Vamsi", href: site.linkedin },
  { label: "Resume", value: "Download PDF", href: site.resume },
];

export default function ContactPage() {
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
              <SectionLabel>Contact</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl">
                Let&apos;s{" "}
                <span className="font-serif font-normal italic text-accent">talk.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
                Have a project idea, an internship opportunity, or just want to connect? Send a
                message and I will get back to you.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>Direct</SectionLabel>
              </Reveal>
              <div className="mt-6 border-t border-line">
                {channels.map((channel, i) => {
                  const external = channel.href.startsWith("http");
                  return (
                    <Reveal key={channel.label} delay={0.05 + i * 0.06}>
                      <a
                        href={channel.href}
                        {...(external || channel.label === "Resume"
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="group flex items-center justify-between gap-4 border-b border-line py-5 transition"
                      >
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                            {channel.label}
                          </p>
                          <p className="mt-1.5 break-all text-base text-ink transition group-hover:text-accent">
                            {channel.value}
                          </p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
              <Reveal delay={0.3}>
                <p className="mt-8 text-sm leading-relaxed text-muted">
                  Prefer a quick message? Use the form. It opens your email app with everything
                  filled in.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[1.75rem] border border-line bg-surface/60 p-6 md:p-9">
                <ContactForm email={site.email} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
