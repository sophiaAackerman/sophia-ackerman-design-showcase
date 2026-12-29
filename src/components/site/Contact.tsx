import { useState } from "react";
import { Check, Copy, MessageCircle, Phone, Send } from "lucide-react";
import compact from "@/assets/sticker-compact.png.asset.json";
import { PHONE } from "./content";
import { Heart, Stamp, Star, Tape } from "./Decor";

const FACEBOOK_URL = "https://www.facebook.com/share/1MihB6BWF5/";

const cardClass =
  "group relative flex items-center gap-4 border border-charcoal/25 bg-paper p-5 text-charcoal shadow-scrap transition-all duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1.5";
const iconClass =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform motion-safe:group-hover:rotate-[-8deg]";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-crimson">Chapter 05</span>
          <span className="h-px flex-1 bg-charcoal/40" />
        </div>
        <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-wide sm:text-7xl">Contact</h2>
        <p className="mt-2 font-script text-4xl text-burgundy sm:text-5xl">say hello, I'd love to hear your idea</p>
        <img
          src={compact.url}
          alt=""
          width={480}
          height={480}
          loading="lazy"
          className="sticker absolute -top-4 right-0 hidden w-32 rotate-12 md:block"
        />
      </div>

      <div className="check-pattern relative mt-12 p-2.5 shadow-scrap sm:p-4">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
        <div className="grid gap-4 bg-blush-paper p-4 sm:grid-cols-2 sm:p-6">
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className={cardClass}>
            <span className={`${iconClass} font-display text-2xl`} aria-hidden="true">
              f
            </span>
            <span className="min-w-0">
              <span className="eyebrow block text-crimson">Facebook</span>
              <span className="block truncate text-xl font-semibold">Sophia Ackerman</span>
            </span>
          </a>

          <div className={cardClass}>
            <span className={iconClass} aria-hidden="true">
              <Phone className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="eyebrow block text-crimson">Phone</span>
              <a href={`tel:${PHONE}`} className="block truncate text-xl font-semibold hover:text-crimson">
                {PHONE}
              </a>
            </span>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy phone number"
              className="eyebrow inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-charcoal px-3 py-2 transition-colors hover:bg-blush"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <a href={`https://t.me/${PHONE}`} target="_blank" rel="noreferrer" className={cardClass}>
            <span className={iconClass} aria-hidden="true">
              <Send className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="eyebrow block text-crimson">Telegram</span>
              <span className="block truncate text-xl font-semibold">{PHONE}</span>
            </span>
          </a>

          <a href={`https://wa.me/${PHONE.replace("+", "")}`} target="_blank" rel="noreferrer" className={cardClass}>
            <span className={iconClass} aria-hidden="true">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="eyebrow block text-crimson">WhatsApp</span>
              <span className="block truncate text-xl font-semibold">{PHONE}</span>
            </span>
          </a>
        </div>
      </div>

      <footer className="rule-double mt-16 flex flex-col items-center gap-4 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <Stamp className="h-16 w-16 text-burgundy" />
          <div>
            <p className="font-display text-2xl uppercase tracking-wider">Sophia Ackerman</p>
            <p className="eyebrow text-muted-foreground">UI/UX · Web · Graphic design</p>
          </div>
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Heart className="h-4 w-4 text-crimson" />© {new Date().getFullYear()} Sophia Ackerman. All rights reserved.
          <Star className="h-4 w-4 text-gold" />
        </p>
      </footer>
    </section>
  );
}
