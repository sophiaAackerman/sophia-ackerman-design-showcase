import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import teacup from "@/assets/sticker-teacup.png.asset.json";
import { FAQS } from "./content";
import { ChapterHeading, Heart } from "./Decor";

export function Questions() {
  return (
    <section id="questions" className="torn-y paper-grain bg-blush-paper py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative">
          <ChapterHeading chapter="CHAPTER 04" title="QUESTIONS" script="let's make it feel simple">
            The practical details, gathered in one place. Open a card for answers about payments, pricing, timing,
            revisions, and our first steps together.
          </ChapterHeading>
          <img
            src={teacup.url}
            alt=""
            width={480}
            height={480}
            loading="lazy"
            className="sticker absolute right-0 top-8 hidden w-40 rotate-6 lg:block"
          />
        </div>

        <Accordion type="single" collapsible className="mt-12 grid gap-5 lg:max-w-4xl">
          {FAQS.map((faq) => (
            <AccordionItem
              key={faq.n}
              value={faq.n}
              className="border border-charcoal/25 bg-paper shadow-scrap transition-shadow duration-300 hover:shadow-lift data-[state=open]:border-charcoal"
            >
              <AccordionTrigger className="gap-4 px-5 py-5 hover:no-underline sm:px-7 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-crimson">
                <span className="min-w-0">
                  <span className="eyebrow block text-crimson">{faq.sublabel}</span>
                  <span className="mt-2 flex items-baseline gap-3">
                    <span className="font-display text-3xl leading-none text-burgundy">{faq.n}</span>
                    <span className="font-serif text-xl font-semibold leading-snug text-charcoal sm:text-2xl">
                      {faq.title}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-6 sm:px-7">
                <div className="space-y-3 border-t border-dashed border-charcoal/35 pt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                  {faq.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {faq.bullets ? (
                    <ul className="space-y-2.5 pt-1">
                      {faq.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <Heart className="mt-1.5 h-4 w-4 shrink-0 text-crimson" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {faq.prices ? (
                    <>
                      <dl className="grid grid-cols-2 gap-3 pt-2">
                        {faq.prices.map((p) => (
                          <div key={p.label} className="border border-charcoal/30 bg-blush-paper p-4 text-center">
                            <dt className="eyebrow text-burgundy">{p.label}</dt>
                            <dd className="mt-1 font-display text-2xl tracking-wide text-charcoal sm:text-3xl">
                              {p.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="text-sm italic leading-relaxed text-muted-foreground sm:text-base">
                        {faq.priceNote}
                      </p>
                    </>
                  ) : null}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
