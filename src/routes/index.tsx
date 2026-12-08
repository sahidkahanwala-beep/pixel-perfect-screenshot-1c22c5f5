import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Statement } from "@/components/site/Statement";
import { GiantNumber } from "@/components/site/GiantNumber";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Areas } from "@/components/site/Areas";
import { Reviews } from "@/components/site/Reviews";
import { Quote } from "@/components/site/Quote";
import { Footer } from "@/components/site/Footer";
import { MobileBar } from "@/components/site/MobileBar";
import { EMAIL, IMG, TOWNS } from "@/lib/site-data";

const TITLE = "TGM Groundworks & Landscaping | Patios, Landscaping & Groundworks in St Asaph & North Wales";
const DESC = "Porcelain patios, decking, fencing and groundworks in St Asaph, Rhyl, Prestatyn and Denbigh. Free, no-obligation quotes from one North Wales team.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  name: "TGM Groundworks & Landscaping Ltd",
  slogan: "Paving the way.",
  telephone: "+447391549562",
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "St Asaph", postalCode: "LL17", addressRegion: "Denbighshire", addressCountry: "GB" },
  areaServed: TOWNS.map((t) => ({ "@type": "City", name: t.name })),
  openingHours: "Mo-Sa",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/t-03.jpg" },
      { name: "twitter:image", content: "/t-03.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }, { rel: "preload", as: "image", href: IMG.t03.src, fetchPriority: "high" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <GiantNumber />
        <CaseStudies />
        <Services />
        <Process />
        <Areas />
        <Reviews />
        <Quote />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
