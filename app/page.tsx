import Image from "next/image"

import { SiteNav } from "@/components/site-nav"
import { WorkGrid } from "@/components/work-grid"
import { Pricing } from "@/components/pricing"
import { site } from "@/lib/content"

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-14 md:px-10 md:pt-24 md:pb-20">
        <p className="eyebrow mb-6">{site.role} · {site.location}</p>
        <h1 className="display max-w-4xl text-[2.75rem] leading-[1.03] sm:text-6xl md:text-7xl">
          Quiet photographs of{" "}
          <em className="italic text-foreground/80">light</em>, place and the
          people in between.
        </h1>
        <div className="mt-10 flex flex-col gap-8 border-t border-border/70 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            {site.intro}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#work"
              className="inline-flex h-12 items-center border border-border px-7 text-[0.78rem] font-medium tracking-[0.16em] uppercase transition-colors hover:bg-foreground hover:text-background"
            >
              View the work
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-[0.78rem] font-medium tracking-[0.16em] uppercase text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:decoration-foreground"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted md:aspect-[2/1]">
          <Image
            src="/images/hero.jpg"
            alt="Mountain peaks above a sea of cloud at sunrise"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border/70 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[0.85fr_1fr] md:gap-20 md:px-10">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
          <Image
            src="/images/about.jpg"
            alt="A film camera and printed photographs laid out on a wooden desk"
            fill
            sizes="(max-width: 768px) 100vw, 460px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-5">Introduction</p>
          <h2 className="display mb-6 text-3xl sm:text-4xl md:text-5xl">
            Hello — I&apos;m {site.name.split(" ")[0]}.
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              I&apos;m a photographer based in {site.location}, working between
              landscape, portraiture and the quieter corners of everyday life. My
              pictures tend to be unhurried — made slowly, in real light, with an
              eye for the moment just before something changes.
            </p>
            <p>
              I shoot on commission for magazines, studios and independent brands,
              and I keep a small practice of personal projects that keep the work
              honest. If you like what you see here, I&apos;d love to hear what
              you&apos;re imagining.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border/70 pt-8 text-sm">
            <div>
              <dt className="eyebrow mb-2">Based</dt>
              <dd className="text-foreground">{site.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Working</dt>
              <dd className="text-foreground">Worldwide, by commission</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Focus</dt>
              <dd className="text-foreground">Landscape · Portrait · Documentary</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Availability</dt>
              <dd className="text-foreground">Booking 2026 — 2027</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-foreground py-24 text-background md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow mb-6 text-background/50">Contact</p>
        <h2 className="display max-w-3xl text-4xl sm:text-5xl md:text-6xl">
          Have a project in mind? Let&apos;s talk.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-background/60">
          The quickest way to reach me is email — tell me a little about what
          you&apos;re planning and I&apos;ll get back to you within a couple of
          days.
        </p>

        <a
          href={`mailto:${site.email}`}
          className="group mt-10 inline-flex items-center gap-3 border-b border-background/30 pb-2 text-2xl transition-colors hover:border-background/80 sm:text-3xl"
        >
          <span className="font-serif">{site.email}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>

        <div className="mt-16 flex flex-col gap-2 border-t border-background/15 pt-8 text-sm text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All photographs © the artist.</p>
          <p className="tracking-[0.16em] uppercase">Instagram · Behance</p>
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <WorkGrid />
        <About />
        <Pricing />
        <Contact />
      </main>
    </>
  )
}
