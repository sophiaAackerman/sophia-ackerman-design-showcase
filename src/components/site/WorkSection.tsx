import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { WORKS, type Work } from "./content";
import { ChapterHeading, Tape } from "./Decor";

const TILT = ["-rotate-1", "rotate-1", "rotate-[0.6deg]", "-rotate-[0.8deg]"];

export function WorkSection() {
  const [active, setActive] = useState<Work | null>(null);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <ChapterHeading chapter="Chapter 03" title="My Work" script="clippings from the studio">
        Eight projects, pinned to the page. Tap any card to see the full piece.
      </ChapterHeading>

      <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {WORKS.map((work, i) => (
          <li key={work.title} className={TILT[i % TILT.length]}>
            <button
              type="button"
              onClick={() => setActive(work)}
              aria-label={`Open ${work.title}`}
              className="group relative flex h-full w-full cursor-pointer flex-col border border-charcoal/25 bg-paper p-5 text-left shadow-scrap transition-all duration-300 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson motion-safe:hover:-translate-y-2 sm:p-7"
            >
              <Tape className={i % 2 === 0 ? "-top-3 left-6 -rotate-6" : "-top-3 right-6 rotate-6"} />
              <span className="eyebrow text-gold">Clipping {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-3xl uppercase leading-[1.05] tracking-wide text-charcoal transition-colors group-hover:text-crimson sm:text-4xl">
                {work.title}
              </h3>
              <p className="mt-3 border-t border-charcoal/25 pt-3 leading-relaxed text-foreground/80">
                {work.description}
              </p>
              <div className="mt-5 overflow-hidden border border-charcoal/20 bg-muted">
                <img
                  src={work.image}
                  alt={work.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <span className="eyebrow mt-4 text-crimson">View full piece →</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={active !== null} onOpenChange={(o) => (o ? undefined : setActive(null))}>
        <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-none border-charcoal bg-paper p-5 sm:rounded-none sm:p-8">
          {active ? (
            <>
              <DialogTitle className="pr-8 font-display text-3xl font-normal uppercase leading-tight tracking-wide sm:text-4xl">
                {active.title}
              </DialogTitle>
              <DialogDescription className="mt-3 border-t border-charcoal/25 pt-3 font-serif text-base leading-relaxed text-foreground/80">
                {active.description}
              </DialogDescription>
              <img src={active.image} alt={active.alt} className="mt-5 h-auto w-full border border-charcoal/20" />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
