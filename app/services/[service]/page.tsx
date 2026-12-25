import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "@/app/enquiry/EnquiryForm";
import { siteConfig } from "@/app/seo";
import { notFound } from "next/navigation";
import { CopySection, PageFaq, PageLinks, JsonLd, rewriteMetadata } from "@/app/components/RewritePage";
import { pages } from "@/app/data/rewrite";

type Props = { params: Promise<{ service: string }> };
export function generateStaticParams() { return Object.keys(pages).filter(path => path.startsWith("/services/")).map(path => ({ service: path.split("/")[2] })); }
export async function generateMetadata({ params }: Props) {
  const path = `/services/${(await params).service}`;
  return pages[path] ? rewriteMetadata(path) : { title: "Page not found", robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const path = `/services/${(await params).service}`;
  if (!pages[path]) notFound();
  const page = pages[path];
  const images: Record<string, string> = {
    "office-fit-out": "/interiors/office.webp",
    "home-interior": "/interiors/living.webp",
    "modular-kitchen": "/interiors/kitchen.webp",
    wardrobes: "/interiors/wardrobe.webp",
    "false-ceiling": "/interiors/ceiling.webp",
  };
  const image = images[path.split("/")[2]];
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: page.h1, serviceType: page.service,
      provider: { "@id": `${siteConfig.url}/#business` }, areaServed: ["Kathmandu", "Lalitpur", "Bhaktapur"], url: `${siteConfig.url}${path}` }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"], ["Services", "/products"], [page.service, path]].map(([name, href], i) => ({
        "@type": "ListItem", position: i + 1, name, item: `${siteConfig.url}${href}`,
      })) }} />
    <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-widest mb-4">Grow More Interior · Kathmandu</p>
          <h1 className="text-4xl font-serif leading-tight">{page.h1}</h1>
          <p className="mt-4 text-sm text-gray-600">Reviewed by Atharva Raj Gupta, Founder and civil engineer · Last updated 15 December 2026</p>
          <p className="my-6 leading-7">{page.intro}</p>
          <a href="tel:+9779840801600" className="inline-block rounded bg-[#C9A84C] px-6 py-3 font-semibold">Call 984-0801600</a>
          <div className="relative aspect-[4/3] mt-8 overflow-hidden rounded-xl">
            <Image src={image} alt={`${page.service} design inspiration`} fill sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <p className="mt-2 text-xs text-gray-500">Design inspiration</p>
          <Link href="/projects" className="inline-block underline mt-5">See all projects</Link>
        </div>
        <div className="rounded-xl bg-[#f7f4ee] p-6">
          <h2 className="text-2xl font-semibold">Get a free design and quote</h2>
          <p className="mt-3 text-sm">Tell us about your space. We’ll call you back, visit to measure, and share a 3D design and an itemised quote. The 3D design is free, and our quotes include VAT.</p>
          <EnquiryForm service={page.service} />
        </div>
      </div>
    </section>
    {page.sections.map(section => <CopySection key={section.title} {...section} />)}
    {page.links && <PageLinks links={page.links} />}
    <PageFaq path={path} />
  </>;
}
