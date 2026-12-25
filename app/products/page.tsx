import Link from "next/link";
import { Callout, CollectionGrid, FAQSection, PageHero, SectionHeader } from "../components/PageSections";
import { collections, spaces } from "../data/growmore";
import { pages, serviceCards } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/products"];
export const metadata = createMetadata({ ...page, path: "/products" });

export default async function ProductsPage({ searchParams }: {
  searchParams: Promise<{ room?: string | string[]; look?: string | string[] }>;
}) {
  const params = await searchParams;
  const room = typeof params.room === "string" && spaces.includes(params.room) ? params.room : undefined;
  const look = typeof params.look === "string" ? params.look : undefined;
  const styleSlugs: Record<string, string> = {
    Minimalist: "modern-minimalist", "Classical Luxury": "neo-classical",
    Scandinavian: "scandinavian-cozy", Industrial: "industrial-loft",
    "Art Deco": "art-deco", Japandi: "japandi-fusion",
  };
  const selectedStyle = look ? styleSlugs[look] : undefined;
  const roomSlugs: Record<string, string[]> = {
    "Corporate Office": ["corporate-excellence"],
    "Retail Space": ["retail-luxe"],
    Hospitality: ["industrial-loft", "retail-luxe", "art-deco", "japandi-fusion"],
    "Outdoor Terrace": ["modern-minimalist", "scandinavian-cozy", "japandi-fusion"],
  };
  const visibleCollections = collections.filter((collection) => {
    const matchesRoom = !room || (roomSlugs[room]
      ? roomSlugs[room].includes(collection.slug)
      : collection.category !== "Commercial Design");
    return matchesRoom && (!selectedStyle || collection.slug === selectedStyle);
  });
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero
        eyebrow="Design Collections"
        title={page.h1}
        copy={page.intro}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Design Collections" title={room ? `Design ideas for ${room.toLowerCase()}` : "Design styles"} copy="We design in any style you like. These are the styles our clients ask for most." />
        {(room || selectedStyle) && <div className="mb-6 flex flex-wrap items-center gap-4">
          <p role="status" className="text-sm">{visibleCollections.length} collections{room ? ` for ${room}` : ""}{selectedStyle ? ` · ${look}` : ""}</p>
          <Link href="/products" className="text-sm font-semibold underline">Clear filters</Link>
        </div>}
        {visibleCollections.length ? <CollectionGrid items={visibleCollections} /> : <p>No collections match these filters. Clear filters to explore all designs.</p>}
      </section>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Design by Space" title={page.h1} copy={page.intro} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {spaces.map((space) => (
              <a key={space} href={`/products?${new URLSearchParams({ room: space, ...(look && selectedStyle ? { look } : {}) }).toString()}`} aria-current={room === space ? "page" : undefined} className="rounded-lg border border-gray-200 bg-[#f7f4ee] p-5 text-sm font-bold text-[#1a1614] transition hover:border-[#C9A84C] hover:bg-white aria-[current=page]:border-[#C9A84C] aria-[current=page]:bg-white">
                {space}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Design Overview" title="Key features and materials" />
        <div className="grid gap-5 md:grid-cols-3">
          {visibleCollections.slice(0, 6).map((collection) => (
            <div key={collection.slug} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C9A84C]">{collection.category}</p>
              <h3 className="mt-2 text-xl font-bold text-[#1a1614]">{collection.name}</h3>
              <dl className="mt-4 space-y-2 text-sm text-gray-600">
                <div><dt className="inline font-bold text-[#1a1614]">Scope: </dt><dd className="inline">{collection.size}</dd></div>
                <div><dt className="inline font-bold text-[#1a1614]">Materials: </dt><dd className="inline">{collection.finish}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="What Is Included"
            title={page.sections[0].title}
            copy={page.sections[0].body}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map(([title, copy, href]) => (
              <article key={title} className="rounded-lg border border-gray-200 bg-[#f7f4ee] p-6">
                <h3 className="text-lg font-bold text-[#1a1614]"><Link href={href}>{title}</Link></h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FAQSection
        eyebrow="Interior Design FAQ"
        title="Questions"
        items={page.faq ?? []}
      />
      <Callout />
    </main>
  );
}
