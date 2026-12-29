import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { WorkSection } from "@/components/site/WorkSection";
import { Questions } from "@/components/site/Questions";
import { Contact } from "@/components/site/Contact";

const TITLE = "Sophia Ackerman — UI/UX, Web & Graphic Designer";
const DESCRIPTION =
  "Websites, landing pages, rebranding, logos and social graphics by Sophia Ackerman — with zero-pressure custom previews and fair pricing from $75.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <About />
        <WorkSection />
        <Questions />
        <Contact />
      </main>
    </div>
  );
}
