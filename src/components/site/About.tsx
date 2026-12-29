import portrait from "@/assets/sophia-portrait.jpg.asset.json";
import bow from "@/assets/sticker-bow.png.asset.json";
import { ABOUT_CARDS, ABOUT_TEXT } from "./content";
import { ChapterHeading, Heart, Star, Tape } from "./Decor";

export function About() {
  return (
    <section id="about" className="torn-y paper-grain bg-blush-paper py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ChapterHeading chapter="Chapter 02" title="About Me" script="the girl behind the pixels" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
            <figure className="relative -rotate-3 bg-paper p-3 pb-14 shadow-lift transition-transform duration-500 motion-safe:hover:rotate-0">
              <Tape className="-top-3 left-4 -rotate-12" />
              <Tape className="-top-3 right-4 rotate-12" />
              <img
                src={portrait.url}
                alt="Portrait of Sophia Ackerman"
                width={1125}
                height={1471}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="absolute inset-x-0 bottom-2 text-center font-script text-3xl text-burgundy">
                Sophia Ackerman
              </figcaption>
            </figure>
            <img
              src={bow.url}
              alt=""
              width={480}
              height={480}
              loading="lazy"
              className="sticker absolute -bottom-8 -right-4 w-24 rotate-12"
            />
            <Heart className="absolute -left-3 top-1/3 h-9 w-9 text-crimson" />
            <Star className="absolute -right-3 top-10 h-8 w-8 text-gold" />
          </div>

          <div className="lg:col-span-8">
            <p className="text-lg leading-relaxed text-charcoal first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-crimson sm:text-xl sm:leading-relaxed">
              {ABOUT_TEXT}
            </p>

            <div className="relative mt-10 border-2 border-charcoal bg-paper p-6 shadow-scrap">
              <span className="eyebrow absolute -top-3 left-5 bg-charcoal px-3 py-1 text-paper">Education</span>
              <p className="mt-2 font-display text-2xl uppercase tracking-wide">Bachelor of Science (B.Sc Computer Science)</p>
              <p className="mt-2 leading-relaxed text-foreground/80">
                Vishwakarma College of Arts, Commerce and Science, Pune.
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {ABOUT_CARDS.map((c, i) => (
            <li
              key={c.title}
              className="relative border border-charcoal/25 bg-paper p-6 shadow-scrap transition-all duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1.5"
            >
              <span className="eyebrow text-gold">No. {i + 1}</span>
              <h3 className="mt-2 font-display text-2xl uppercase tracking-wide">{c.title}</h3>
              <p className="mt-3 border-t border-charcoal/20 pt-3 leading-relaxed text-foreground/80">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
