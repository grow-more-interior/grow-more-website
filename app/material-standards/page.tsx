import { FAQSection, PageHero } from "../components/PageSections";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/material-standards"];
export const metadata = createMetadata({ ...page, path: "/material-standards" });

const rows = page.sections[0].table!.slice(1);

export default function MaterialStandardsPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Material Standards" title={page.h1} copy={page.intro} />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="grid grid-cols-3 bg-[#1a1614] px-5 py-4 text-xs font-bold uppercase tracking-widest text-white">
            <span>Category</span>
            <span>Brands and grades</span>
            <span>Where we use it</span>
          </div>
          {rows.map(([property, result, standard]) => (
            <div key={property} className="grid grid-cols-3 border-t border-gray-100 px-5 py-4 text-sm">
              <span className="font-bold text-[#1a1614]">{property}</span>
              <span className="font-bold text-[#C9A84C]">{result}</span>
              <span className="text-gray-600">{standard}</span>
            </div>
          ))}
        </div>
      </section>
      <FAQSection
        eyebrow="Material Care"
        title="Why it matters"
        items={[
          ["Why BWP plywood or WPC near water?", "Ordinary plywood absorbs water and swells. BWP plywood is bonded to survive boiling water, and WPC doesn’t absorb water at all, so both last much longer under sinks and on damp walls."],
          ["Why branded hardware?", "Hinges and channels open and close thousands of times a year. Branded fittings stay aligned and keep closing smoothly."],
        ]}
      />
    </main>
  );
}
