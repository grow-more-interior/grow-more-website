import { PageHero } from "../components/PageSections";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/careers"];
export const metadata = createMetadata({ ...page, path: "/careers" });

export default function CareersPage() {
  return (
    <main className="bg-[#f7f4ee]">
      <PageHero eyebrow="Careers" title={page.h1} copy={page.intro} />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1614]">How to apply</h2>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            {page.sections[0].body}
          </p>
        </div>
        <a className="underline" href="mailto:info@growmoreinterior.com">Apply by email</a>
      </section>
    </main>
  );
}
