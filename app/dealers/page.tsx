import { PageHero, SectionHeader } from "../components/PageSections";
import { dealers } from "../data/growmore";
import { createMetadata } from "../seo";

import { pages } from "../data/rewrite";
const page = pages["/dealers"];
export const metadata = createMetadata({ ...page, path: "/dealers" });

export default function DealersPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Showrooms & Studios" title={page.h1} copy={page.intro} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeader eyebrow="Locations" title="Visit us" copy="See materials and meet a designer." />
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <iframe src="https://maps.google.com/maps?q=Uttar%20Dhoka%2C%20Durbar%20Marg%2C%20Kathmandu-2&t=m&z=12&output=embed&iwloc=near" title="Grow More studio map" className="h-[420px] w-full border-0" loading="lazy" />
          </div>
        </div>
        <div className="grid gap-4">
          {dealers.map(([name, area, phone, hours]) => (
            <div key={`${name}-${area}`} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#1a1614]">{name}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{area}</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-gray-400">{hours}</p>
              {phone ? <a href={`tel:+9779840801600`} className="mt-3 inline-block text-sm font-bold text-[#C9A84C]">{phone}</a> : null}
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Materials", "See board, laminate, acrylic and hardware samples."],
            ["Design consultation", "Meet a designer and talk through your plan and budget."],
            ["Site visit", "Book a site visit and measurement."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-lg border border-gray-200 bg-[#f7f4ee] p-6">
              <h2 className="text-lg font-bold text-[#1a1614]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
