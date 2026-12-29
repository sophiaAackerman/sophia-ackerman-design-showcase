import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "./content";
import { Stamp } from "./Decor";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-double border-charcoal bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="#portfolio" className="group flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Stamp className="h-12 w-12 text-burgundy transition-transform duration-500 motion-safe:group-hover:rotate-[20deg]" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl uppercase leading-none tracking-wider text-charcoal">
              Sophia Ackerman
            </span>
            <span className="eyebrow block truncate text-[0.6rem] text-muted-foreground">UI/UX · Web · Graphic design</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow relative py-1 text-charcoal transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-crimson after:transition-transform hover:text-crimson hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal text-charcoal md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-charcoal/30 bg-paper px-4 pb-3 md:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="eyebrow block border-b border-dashed border-charcoal/25 py-3 text-charcoal last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
