const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          className="font-serif text-lg tracking-tight text-foreground"
        >
          Elena Márquez
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[0.78rem] font-medium tracking-[0.16em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-[0.78rem] font-medium tracking-[0.16em] uppercase text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:decoration-foreground"
        >
          Enquire
        </a>
      </nav>
    </header>
  )
}
