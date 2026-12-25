import Link from "next/link";
import { pages } from "../data/rewrite";
import { createMetadata, siteConfig } from "../seo";
import { FAQSection, InfoCard, PageHero, SectionHeader } from "./PageSections";
import EnquiryForm from "../enquiry/EnquiryForm";

export const rewriteMetadata = (path: string) => createMetadata({ ...pages[path], path });
const business = { "@id": `${siteConfig.url}/#business` };
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
function EnquiryBlock() {
  return <section id="enquiry" className="bg-[#f7f4ee] px-6 py-16"><div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-6 sm:p-10 shadow-sm">
    <h2 className="text-3xl font-extrabold text-[#1a1614]">Get a free design and quote</h2>
    <p className="mt-4 text-gray-600 leading-7">Tell us about your space. We&apos;ll call you back, visit to measure, and share a 3D design and an itemised quote. The 3D design is free, and our quotes include VAT.</p>
    <EnquiryForm />
    <p className="mt-5 text-sm text-gray-600">Prefer to talk? <a className="underline" href="tel:+9779840801600">Call 984-0801600</a> or <a className="underline" href="https://wa.me/9779840801600">WhatsApp us</a>.</p>
  </div></section>;
}
export function CopySection({ title, body, table, items }: { title: string; body: string; table?: string[][]; items?: [string, string][] }) {
  return <section className="mx-auto max-w-7xl px-6 py-10">
    <SectionHeader eyebrow="" title={title} />
    {table && <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white mb-6">
      <table className="w-full text-left text-sm leading-6">
        <thead className="bg-[#1a1614] text-white"><tr>{table[0].map(header => <th key={header} scope="col" className="px-4 py-4">{header}</th>)}</tr></thead>
        <tbody>{table.slice(1).map(([label, ...cells]) => <tr key={label} className="border-t border-gray-200"><th scope="row" className="px-4 py-4 font-semibold align-top">{label}</th>{cells.map((cell, i) => <td key={i} className="px-4 py-4 align-top text-gray-700">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>}
    {items && <div className="grid gap-5 sm:grid-cols-2 mb-6">{items.map(([heading, copy]) => <InfoCard key={heading} title={heading} copy={copy} />)}</div>}
    {body && <div className="max-w-4xl space-y-4 text-gray-700 leading-8">{body.split("\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>}
  </section>;
}
export function PageLinks({ links, title }: { links: [string, string][]; title?: string }) {
  return <section className="mx-auto max-w-7xl px-6 py-10">{title && <SectionHeader eyebrow="" title={title} />}<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{links.map(([label, href]) => <Link className="rounded-lg border border-gray-200 bg-white p-6 font-semibold text-[#1a1614] hover:border-[#C9A84C] transition" key={href} href={href}>{label} <span aria-hidden="true">↗</span></Link>)}</div></section>;
}
export function PageFaq({ path }: { path: string }) {
  const faq = pages[path].faq;
  if (!faq?.length) return null;
  return <><JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }} /><FAQSection eyebrow="" title="FAQs" items={faq} /></>;
}
export default function RewritePage({ path }: { path: string }) {
  const page = pages[path];
  return <>
    <PageHero eyebrow="" title={page.h1} copy={page.intro} />
    <p className="mx-auto max-w-7xl px-6 pt-8 text-sm text-gray-600">
      {path.startsWith("/design-guides/")
        ? "Written by Grow More Interior’s kitchen team · Reviewed by Atharva Raj Gupta, Founder and civil engineer"
        : "Grow More Interior project team · Published 15 December 2026"}
      {" · Last updated 15 December 2026"}
    </p>
    {page.article && <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: page.h1, datePublished: "2026-12-15", dateModified: "2026-12-15", author: business, publisher: business }} />}
    {page.sections.map(section => <CopySection key={section.title} {...section} />)}
    {page.links && <PageLinks links={page.links} />}
    <PageFaq path={path} />
    <EnquiryBlock />
  </>;
}
