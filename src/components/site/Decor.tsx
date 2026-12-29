import { cn } from "@/lib/utils";

export function Stamp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} role="img" aria-label="SA monogram stamp">
      <defs>
        <path id="stamp-ring" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
      <text fontSize="8.4" letterSpacing="2.1" fill="currentColor" style={{ fontFamily: "var(--font-serif)", fontWeight: 600 }}>
        <textPath href="#stamp-ring">SOPHIA ACKERMAN ✦ DESIGN STUDIO ✦</textPath>
      </text>
      <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fontSize="30"
        fill="currentColor"
        style={{ fontFamily: "var(--font-display)", letterSpacing: "1px" }}
      >
        SA
      </text>
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("sticker", className)}>
      <path
        d="M12 21s-7.5-4.6-10-9.6C.3 7.9 2.3 4 6 4c2.2 0 3.8 1.2 6 3.600C14.2 5.2 15.8 4 18 4c3.7 0 5.7 3.9 4 7.4-2.5 5-10 9.6-10 9.600z"
        fill="currentColor"
        stroke="var(--paper)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("sticker", className)}>
      <path
        d="M12 1c.9 6.3 3.7 9.1 11 11-7.3 1.9-10.1 4.7-11 11-.9-6.3-3.7-9.1-11-11 7.3-1.9 10.1-4.7 11-11z"
        fill="currentColor"
        stroke="var(--paper)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Tape({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("washi absolute block h-6 w-24", className)} />;
}

export function ChapterHeading({
  chapter,
  title,
  script,
  children,
  className,
}: {
  chapter: string;
  title: string;
  script?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-3">
        <span className="eyebrow text-crimson">{chapter}</span>
        <span className="h-px flex-1 bg-charcoal/40" />
      </div>
      <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-wide text-charcoal sm:text-7xl">
        {title}
      </h2>
      {children ? <p className="mt-4 text-lg leading-relaxed text-foreground/80">{children}</p> : null}
      {script ? <p className="mt-2 font-script text-4xl text-burgundy sm:text-5xl">{script}</p> : null}
    </header>
  );
}
