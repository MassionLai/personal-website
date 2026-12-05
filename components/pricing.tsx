import { plans } from "@/lib/content"
import { cn } from "@/lib/utils"

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-[3px] size-4 shrink-0 text-muted-foreground"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-border/70 bg-secondary/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Pricing</p>
          <h2 className="display text-4xl sm:text-5xl md:text-6xl">
            Ways to work together
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Transparent starting points. Every project is a little different —
            get in touch and we&apos;ll shape the details around what you need.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col p-8 md:p-10",
                plan.featured ? "bg-foreground text-background" : "bg-background"
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full border border-background/30 px-2.5 py-1 text-[0.6rem] font-medium tracking-[0.16em] uppercase text-background/80">
                    Popular
                  </span>
                )}
              </div>
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed",
                  plan.featured ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {plan.summary}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="display text-4xl md:text-5xl">{plan.price}</span>
                <span
                  className={cn(
                    "text-[0.72rem] font-medium tracking-[0.14em] uppercase",
                    plan.featured ? "text-background/60" : "text-muted-foreground"
                  )}
                >
                  {plan.unit}
                </span>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check />
                    <span
                      className={cn(
                        plan.featured ? "text-background/85" : "text-foreground/80"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "mt-10 inline-flex h-11 items-center justify-center border px-6 text-[0.78rem] font-medium tracking-[0.16em] uppercase transition-colors",
                  plan.featured
                    ? "border-background/40 bg-background text-foreground hover:bg-background/90"
                    : "border-border bg-transparent text-foreground hover:bg-foreground hover:text-background"
                )}
              >
                Enquire
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          All prices exclude VAT and travel. Prints and fine-art editions are
          available on request.
        </p>
      </div>
    </section>
  )
}
