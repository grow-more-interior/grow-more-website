import { Callout, FAQSection, PageHero } from "../components/PageSections";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/design-guides"];
export const metadata = createMetadata({ ...page, path: "/design-guides" });

const guides = page.links ?? [];

export default function DesignGuidesPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Design Guides" title={page.h1} copy={page.intro} />
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {guides.map(([title, href]) => (
          <article key={title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C9A84C]">Guide</p>
            <h2 className="mt-3 text-xl font-bold text-[#1a1614]"><a href={href}>{title}</a></h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">{pages[href].intro}</p>
          </article>
        ))}
      </section>
      <FAQSection
        eyebrow="Planning FAQ"
        title="Planning FAQ"
        items={page.faq ?? []}
      />
      <Callout />
    </main>
  );
}
