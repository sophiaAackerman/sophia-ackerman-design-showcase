import { ArrowUpRight } from "lucide-react";
import compact from "@/assets/sticker-compact.png.asset.json";
import teacup from "@/assets/sticker-teacup.png.asset.json";
import bow from "@/assets/sticker-bow.png.asset.json";
import { CREATE, FEATURES } from "./content";
import { Heart, Star, Tape } from "./Decor";

const TILT = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[1.5deg]"];

export function Hero() {
  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="rule-double flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-charcoal py-2">
        <span className="eyebrow">Chapter 01 · Portfolio</span>
        <span className="eyebrow hidden text-muted-foreground sm:inline">The Design Edition</span>
        <span className="eyebrow text-crimson">Europe → Worldwide</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="font-script text-4xl text-burgundy sm:text-5xl">hello, I'm Sophia</p>
          <h1 className="mt-2 font-display text-[3.4rem] uppercase leading-[0.95] tracking-wide text-charcoal sm:text-8xl">
            Design that makes people <span className="text-crimson">stop scrolling</span>
          </h1>
          <p className="mt-6 max-w-xl border-l-2 border-charcoal pl-4 text-xl font-light leading-snug text-charcoal sm:text-2xl">
            UI/UX, web and graphic design for small brands that want to be remembered — previewed first, priced fairly,
            paid simply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="eyebrow inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-primary-foreground shadow-scrap transition-transform motion-safe:hover:-translate-y-0.5"
            >
              See my work <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="eyebrow inline-flex items-center gap-2 border border-charcoal bg-paper px-6 py-3.5 text-charcoal transition-colors hover:bg-blush"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="check-pattern absolute inset-x-6 bottom-2 top-10 rotate-3 shadow-scrap" aria-hidden="true" />
          <div className="relative mx-4 mt-6 -rotate-2 bg-paper p-6 pt-14 shadow-lift sm:p-8 sm:pt-16">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <p className="eyebrow text-crimson">Today's special</p>
            <p className="mt-2 font-display text-3xl uppercase leading-none tracking-wide sm:text-4xl">
              A free custom preview
            </p>
            <p className="mt-3 border-t border-dashed border-charcoal/40 pt-3 text-base leading-relaxed text-foreground/80">
              See how your brand could look before you commit to anything. No pressure, no strings.
            </p>
            <p className="mt-3 font-script text-3xl text-burgundy">with love, SA</p>
          </div>
          <img
            src={compact.url}
            alt="Vintage gold compact mirror sticker"
            width={480}
            height={480}
            fetchPriority="high"
            className="sticker absolute -left-3 -top-8 w-24 rotate-[-12deg] sm:w-28"
          />
          <img
            src={teacup.url}
            alt="Porcelain teacup sticker"
            width={480}
            height={480}
            className="sticker absolute -bottom-10 -right-1 w-28 rotate-6 sm:w-36"
          />
          <img
            src={bow.url}
            alt="Pink ribbon bow sticker"
            width={480}
            height={480}
            className="sticker absolute -right-1 -top-4 w-20 rotate-12 sm:w-24"
          />
          <Heart className="absolute -bottom-6 left-6 h-9 w-9 text-crimson" />
          <Star className="absolute bottom-16 -left-1 h-7 w-7 text-gold" />
        </div>
      </div>

      <ul className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <li
            key={f.kicker}
            className={`group relative border border-charcoal/25 bg-paper p-6 shadow-scrap transition-all duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0 ${TILT[i] ?? ""}`}
          >
            <span className="absolute right-4 top-3 font-display text-4xl text-blush">0{i + 1}</span>
            <p className="eyebrow text-crimson">{f.kicker}</p>
            <h3 className="mt-3 font-display text-2xl uppercase leading-tight tracking-wide">{f.title}</h3>
            <p className="mt-3 border-t border-charcoal/20 pt-3 leading-relaxed text-foreground/80">{f.text}</p>
          </li>
        ))}
      </ul>

      <div className="check-pattern relative mt-16 p-2.5 shadow-scrap sm:p-4">
        <Tape className="-top-3 left-8 -rotate-6" />
        <Tape className="-top-3 right-8 rotate-3" />
        <div className="bg-paper px-5 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h3 className="font-display text-4xl uppercase leading-none tracking-wide sm:text-5xl">What I can create</h3>
            <p className="font-script text-3xl text-burgundy">pick one, or a few</p>
          </div>
          <ul className="mt-6 grid gap-x-8 border-t-2 border-charcoal sm:grid-cols-2 lg:grid-cols-4">
            {CREATE.map((item, i) => (
              <li
                key={item}
                className="flex items-baseline gap-3 border-b border-dashed border-charcoal/35 py-3.5 text-lg transition-colors hover:text-crimson"
              >
                <span className="eyebrow text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
