import { PageHero, Callout } from "../components/PageSections";
import { createMetadata } from "../seo";
import { pages } from "../data/rewrite";
const page = pages["/certifications"];
export const metadata = createMetadata({ ...page, path: "/certifications" });
export default function QualityPage() {
  return <><PageHero eyebrow="Project Quality" title={page.h1} copy={page.intro} />
  <section className="mx-auto max-w-3xl p-8 leading-8">
    {page.sections.map(({ title, body }) => (
      <div key={title} className="mb-8">
        <h2 className="text-xl font-bold mb-3">{title}</h2>
        <p className="whitespace-pre-line">{body}</p>
      </div>
    ))}
</section><Callout /></>;
}
