import Image from "next/image"

import { works, type Work } from "@/lib/content"
import { cn } from "@/lib/utils"

function frameClass(span: Work["span"]) {
  switch (span) {
    case "tall":
      return "aspect-[2/3]"
    case "wide":
      return "aspect-[3/2]"
    default:
      return "aspect-[3/2]"
  }
}

function WorkItem({ work, index }: { work: Work; index: number }) {
  return (
    <figure className="flex flex-col">
      <div
        className={cn(
          "group relative overflow-hidden bg-muted",
          frameClass(work.span)
        )}
      >
        <Image
          src={work.src}
          alt={work.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
          priority={index === 0}
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="font-serif text-base text-foreground">{work.title}</span>
        <span className="text-[0.68rem] font-medium tracking-[0.18em] uppercase text-muted-foreground">
          {work.series}
        </span>
      </figcaption>
    </figure>
  )
}

export function WorkGrid() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-border/70 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-16">
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl">
              A selection of photographs
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Landscape, portraiture and documentary work, made on commission and
            for personal projects between 2023 and 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
          {works.map((work, index) => (
            <WorkItem key={work.src} work={work} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
