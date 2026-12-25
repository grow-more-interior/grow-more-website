import { pages } from "../../data/rewrite";
import { notFound } from "next/navigation";
import { Callout, PageHero } from "../../components/PageSections";
import { collections } from "../../data/growmore";
import { createMetadata } from "../../seo";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);

  if (!collection) {
    return createMetadata({
      title: "Interior Design Collection | Grow More Interior",
      description: "Explore Grow More Interior design collections for premium residential and commercial spaces.",
      path: `/collection/${slug}`,
    });
  }

  const path = `/collection/${slug}`;
  return createMetadata({ ...pages[path], path, image: collection.image });
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);

  if (!collection) {
    notFound();
  }

  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Grow More Design Concept" title={pages[`/collection/${slug}`].h1} copy={collection.tag} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="overflow-hidden rounded-lg bg-[#e0d8cc] shadow-xl">
          <img src={collection.image} alt={`${collection.name} interior space`} className="h-full min-h-[360px] w-full object-cover" />
        </div>
        <div className="self-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C9A84C]">{collection.category}</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1a1614]">Key features</h2>
          <p className="mt-5 text-base leading-8 text-gray-600">{collection.size}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-5 shadow-sm"><dt className="text-xs font-bold uppercase tracking-widest text-gray-400">Design style</dt><dd className="mt-2 font-bold text-[#1a1614]">{collection.name}</dd></div>
            <div className="rounded-lg bg-white p-5 shadow-sm"><dt className="text-xs font-bold uppercase tracking-widest text-gray-400">Materials we use for this style</dt><dd className="mt-2 font-bold text-[#1a1614]">{collection.finish}</dd></div>
          </dl>
        </div>
      </section>
      <Callout />
    </main>
  );
}
