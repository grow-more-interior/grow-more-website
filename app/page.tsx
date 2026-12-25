import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import FeaturedProjects from "@/components/FeaturedProjects";
import Feature from "@/components/ui/feature-with-image-comparison";
import InspirationGrid from "@/components/InspirationGrid";
import TestimonialsSnippet from "@/components/TestimonialsSnippet";
import CTASection from "@/components/CTASection";
import Services from "@/components/Services";
import ProcessSection from "@/components/ProcessSection";
import StatsTicker from "@/components/StatsTicker";
import LocalSeoSection from "@/components/LocalSeoSection";
import ArrivalPreloader from "@/components/ui/arrival-preloader";
import { pages } from "./data/rewrite";
import { createMetadata, siteConfig } from "./seo";

const home = pages["/"];
export const metadata = createMetadata(home);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: home.faq?.map(([name, text]) => ({
          "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
        })),
      }) }} />
      <ArrivalPreloader brand={siteConfig.name} location="Kathmandu, Nepal" />
      <Hero />
      <StatsTicker />
      <LocalSeoSection />
      <AboutPreview />
      <Services />
      <FeaturedProjects />
      <Feature />
      <ProcessSection />
      <InspirationGrid />
      <TestimonialsSnippet />
      <CTASection />
    </>
  );
}
