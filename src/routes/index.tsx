import { createFileRoute } from "@tanstack/react-router";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { InstagramBanner } from "@/components/sections/InstagramBanner";
import { MenuSection } from "@/components/sections/MenuSection";
import { StorySection } from "@/components/sections/StorySection";
import { ValuesStrip } from "@/components/sections/ValuesStrip";
import { VisitSection } from "@/components/sections/VisitSection";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${SITE.name} | Comida brasileira feita com carinho` },
      {
        name: "description",
        content: `Desde ${SITE.foundedYear}, o sabor da comida brasileira em ${SITE.address.city}. Conheça o self-service do ${SITE.name}, na ${SITE.address.street}.`,
      },
      { property: "og:title", content: SITE.name },
      {
        property: "og:description",
        content: `Comida de verdade, com sabor de casa. Seu almoço em ${SITE.address.city}.`,
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div id="inicio">
      <SiteHeader />
      <main>
        <Hero />
        <ValuesStrip />
        <StorySection />
        <MenuSection />
        <InstagramBanner />
        <VisitSection />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
