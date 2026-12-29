import northCoffee from "@/assets/work-north-coffee.jpg.asset.json";
import cineDaily from "@/assets/work-cine-daily.jpg.asset.json";
import fuelYourBody from "@/assets/work-fuel-your-body.jpg.asset.json";
import porscheGt3 from "@/assets/work-porsche-gt3.jpg.asset.json";
import callingAllMakers from "@/assets/work-calling-all-makers.jpg.asset.json";
import orangeJuice from "@/assets/work-orange-juice.jpg.asset.json";
import spicyBite from "@/assets/work-spicy-bite.jpg.asset.json";
import springMarket from "@/assets/work-spring-market.jpg.asset.json";

export const PHONE = "+37379212752";

export const NAV = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "About Me", href: "#about" },
  { label: "My Work", href: "#work" },
  { label: "Questions", href: "#questions" },
  { label: "Contact", href: "#contact" },
] as const;

export const FEATURES = [
  {
    kicker: "Tools & Apps",
    title: "Figma, Canva & CapCut",
    text: "Three everyday tools, one polished result — easy for you to open, edit and reuse later.",
  },
  {
    kicker: "Custom Previews",
    title: "See it before you commit",
    text: "Zero-pressure visual previews so you can judge the direction before committing to anything.",
  },
  {
    kicker: "Fair Pricing",
    title: "$75–$300, clearly scoped",
    text: "Transparent scope in the $75-$300 range, started with a 20% Revolut deposit.",
  },
  {
    kicker: "Easy Payments",
    title: "Smooth via Revolut",
    text: "A smooth international workflow via Revolut — a few taps from anywhere.",
  },
] as const;

export const CREATE = [
  "Full websites",
  "Landing pages",
  "Rebranding",
  "Logos",
  "Promo banners",
  "Flyers & print",
  "Social media graphics",
  "Identity cards / digital business cards",
] as const;

export const ABOUT_TEXT =
  "Hi there! I’m a young female UI/UX, web, and graphic designer based in Europe with remote experience working alongside multiple marketing agencies in the USA—and a former social media manager, so I know how to make people stop scrolling. Let’s be real: even the smallest brand can blow up with the right visibility, and I love turning ideas into interfaces and visuals people actually remember. Whether you need a full website, landing pages, rebranding, logos, promo banners, flyers and print, social media graphics, identity cards, or digital business cards—or you don’t have a single idea yet and aren’t sure where to start—I’ll guide you step by step across Figma, Canva, and CapCut with strong marketing intuition and zero-pressure custom previews so you can see the direction before committing.";

export const ABOUT_CARDS = [
  {
    title: "Agency Experience",
    text: "Remote work alongside US marketing agencies, plus hands-on social media management.",
  },
  {
    title: "Marketing Intuition",
    text: "Positioning and hooks that help small brands get noticed and remembered.",
  },
  {
    title: "Multi-Tool Craft",
    text: "Figma, Canva and CapCut, with your feedback built into every step.",
  },
] as const;

export type Work = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const WORKS: Work[] = [
  {
    title: "NORTH COFFEE — WARM CAFE UX",
    description:
      "A full coffee shop website and menu concept designed around hospitality warmth and clear browsing. The palette pairs espresso brown, roasted bean tones, and soft cream paper with crisp editorial typography. Product cards, pricing, and location details guide visitors smoothly from curiosity to order.",
    image: northCoffee.url,
    alt: "North Coffee website design with a latte hero photo, drink cards and cafe details",
  },
  {
    title: "CINE DAILY — BOLD EDITORIAL POSTER",
    description:
      "A high-impact entertainment poster and hero layout built with newspaper-meets-cinema energy. It relies on pitch black, crimson red, and stark white for maximum contrast and immediate hierarchy. Oversized condensed lettering, cast credits, and a focused CTA give it release-day punch.",
    image: cineDaily.url,
    alt: "Cine Daily film hero layout in black, red and white with oversized condensed lettering",
  },
  {
    title: "FUEL YOUR BODY — FRESH PROMO FLYER",
    description:
      "A clean promotional flyer for food and wellness ordering that balances appetizing photography with assertive type. Olive green, off-white, and natural tones keep the layout fresh and approachable. Split framing and a prominent price callout move viewers straight toward the order CTA.",
    image: fuelYourBody.url,
    alt: "Fuel Your Body Right flyer with half a salad plate beside bold olive green type",
  },
  {
    title: "PORSCHE GT3 — SPEC INTERFACE CARD",
    description:
      "A sleek automotive product card UI focused on performance specs and scannable hierarchy. Matte black framing, silver metallic bodywork, and a subtle burgundy accent create a precision look. Dividers, telemetry metrics, and a pill configurator button keep technical data effortless to read.",
    image: porscheGt3.url,
    alt: "Porsche GT3 product card with a silver car, performance specs and a pill button",
  },
  {
    title: "CALLING ALL MAKERS — Y2K STAMP POSTER",
    description:
      "A tactile event flyer leaning into zine culture, postage-stamp borders, and retro stickers. Kraft tan, deep forest green, bubblegum pink, and burnt orange give it an indie bazaar personality. Layered text blocks and hand-drawn accents make vendor details feel collectible.",
    image: callingAllMakers.url,
    alt: "Calling All Makers event poster with a pink retro phone inside a postage-stamp border",
  },
  {
    title: "ORANGE — JUICE LAUNCH AD",
    description:
      "A bright beverage promotional graphic engineered for instant feed recognition. Citrus orange, crisp white, and fresh leaf green communicate freshness without clutter. Cropped produce imagery alongside bold vertical titling anchors the bottle as the hero.",
    image: orangeJuice.url,
    alt: "Orange juice promotional graphic with a bottle, an orange slice and vertical title",
  },
  {
    title: "THE SPICY BITE — STREET FOOD GRAPHIC",
    description:
      "A punchy social media promo built over a subtle grid to frame street-food photography. Emerald green, sunburst yellow, and warm cream deliver appetite-driven contrast. Script-plus-display headlines and a direct shop CTA make it ready for campaigns.",
    image: spicyBite.url,
    alt: "The Spicy Bite taco promo in emerald green and yellow on a cream grid",
  },
  {
    title: "SPRING MARKET — COMMUNITY EVENT FLYER",
    description:
      "An illustrated community market poster blending vintage awning stripes with organic editorial shapes. Sage green, tangerine, butter yellow, and sky-blue tones evoke a seasonal gathering. Structured vendor listings keep dates and locations scannable.",
    image: springMarket.url,
    alt: "Spring Market community flyer with awning stripes, an orange title shape and vendor list",
  },
];

export type Faq = {
  n: string;
  sublabel: string;
  title: string;
  body: string[];
  bullets?: string[];
  prices?: { label: string; value: string }[];
  priceNote?: string;
};

export const FAQS: Faq[] = [
  {
    n: "01",
    sublabel: "SIMPLE, SAFE, INTERNATIONAL",
    title: "How do payments & Revolut work?",
    body: [
      "Because I live abroad, US-only payment apps do not work for international transfers to where I am based.",
      "Revolut is by far the safest and easiest option: it is 100% free with zero fees, and clients can fund it with Apple Pay or a US debit card.",
      "Simply download the free Revolut app, add funds with Apple Pay or your debit card, and send to my Revolut username in a few taps.",
    ],
  },
  {
    n: "02",
    sublabel: "A THOUGHTFUL START",
    title: "How do the deposit & starting process work?",
    body: [
      "Once you share the details to get started, we begin with a 20% deposit, and I start working on initial concepts.",
      "As I work, I check in and share proposals for feedback so we stay aligned on the creative direction.",
    ],
  },
  {
    n: "03",
    sublabel: "FAIR TO SMALL BUSINESSES",
    title: "What about pricing & discounts?",
    body: [
      "Project pricing varies depending on the work and scope, with affordable rates and special discounts for small businesses.",
      "As a repeat client perk, you get 20% off your second order, plus many other custom design items are available upon request.",
    ],
    prices: [
      { label: "LOGOS", value: "$75-$100" },
      { label: "BANNERS", value: "$110-$180" },
      { label: "WEBSITES", value: "$260-$300" },
      { label: "IDENTITY CARDS", value: "$75-$120" },
    ],
    priceNote:
      "Full websites range from $260 to $300, landing pages $200-$280, rebranding $180-$260, social media graphics $100-$160, and flyers & print $90-$140 depending on scope.",
  },
  {
    n: "04",
    sublabel: "NO DISAPPEARING ACTS",
    title: "How long does it take?",
    body: [
      "Turnaround is usually up to 1 week maximum, with regular check-ins and previews shared along the way for feedback.",
    ],
  },
  {
    n: "05",
    sublabel: "ROOM TO MAKE IT FEEL RIGHT",
    title: "Do I get revisions?",
    body: [
      "Yes! Once finished, you get free revisions for small tweaks like colors, fonts, photos, or text.",
      "You also get up to 2 full redesigns from scratch for free if you want to explore a completely different direction.",
    ],
  },
  {
    n: "06",
    sublabel: "SEE IT BEFORE YOU DECIDE",
    title: "How does the free preview work?",
    body: [
      "I can create a custom website preview with zero pressure so you can see how it fits your business first.",
      "If you like the concept, we add your real details to make it official, or I can simply walk you through my portfolio.",
    ],
  },
  {
    n: "07",
    sublabel: "YOUR VISION, IN A FEW DETAILS",
    title: "What do you need from me to start?",
    body: [
      "A little context goes a long way. Gather these details and we'll have everything needed for a thoughtful first concept:",
    ],
    bullets: [
      "Your exact brand name, plus your slogan and existing logo if you have them.",
      "What your business does and who your target audience is.",
      "The format or size, and your text and graphics preferences.",
      "Your preferred style and colors, plus any colors to avoid.",
      "2–3 inspiration examples so I can understand and match your vision.",
    ],
  },
];
