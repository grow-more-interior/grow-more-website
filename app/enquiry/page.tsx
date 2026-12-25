import { Callout, PageHero } from "../components/PageSections";
import EnquiryForm from "./EnquiryForm";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/enquiry"];
export const metadata = createMetadata({ ...page, path: "/enquiry" });

export default function EnquiryPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Design Enquiry" title={page.h1} copy={page.intro} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <EnquiryForm />
          <p className="mt-5 text-sm">Prefer to talk? <a href="tel:+9779840801600">Call</a> or <a href="https://wa.me/9779840801600">WhatsApp</a> 984-0801600.</p>
        </div>
      </section>
      <Callout />
    </main>
  );
}
