import { FAQSection, PageHero } from "../components/PageSections";
import EnquiryForm from "../enquiry/EnquiryForm";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/contact"];
export const metadata = createMetadata({ ...page, path: "/contact" });

export default function ContactPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Contact Us" title={page.h1} copy={page.intro} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#1a1614]">Kathmandu studio and office</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">Uttar Dhoka, Durbar Marg, Kathmandu-2, Nepal<br />10:00 AM – 6:00 PM</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#1a1614]">Rupandehi studio</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">By appointment, call <a href="tel:+9779840801600">984-0801600</a></p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#1a1614]">Talk to Us</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600"><a className="font-bold text-[#C9A84C]" href="tel:+9779840801600">984-0801600</a> · <a href="https://wa.me/9779840801600">WhatsApp</a><br /><a className="font-bold text-[#C9A84C]" href="mailto:info@growmoreinterior.com">info@growmoreinterior.com</a></p>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1614]">Get a free design and quote</h2>
          <EnquiryForm />
        </div>
      </section>
      <FAQSection
        eyebrow="Before You Visit"
        title="Before you call"
        items={page.faq ?? []}
      />
    </main>
  );
}
