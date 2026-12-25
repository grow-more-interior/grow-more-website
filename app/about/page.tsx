import { Callout, InfoCard, PageHero, StatsBand } from "../components/PageSections";
import Image from "next/image";
import { leaders } from "../data/growmore";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/about"];
export const metadata = createMetadata({ ...page, path: "/about" });

export default function AboutPage() {
  return (
    <main className="bg-[#f7f4ee]">
      
      <PageHero
        eyebrow="About Us"
        title={page.h1}
        copy={page.intro}
      />
      <StatsBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Person", "@id": "https://www.growmoreinterior.com/about#founder",
        name: "Atharva Raj Gupta", jobTitle: "Founder", worksFor: { "@id": "https://www.growmoreinterior.com/#business" },
        knowsAbout: ["Interior design", "Civil engineering", "Modular kitchens"],
      }) }} />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C9A84C]">Our Story</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1a1614] sm:text-4xl">Design and build under one roof</h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-gray-600">
            <p>{page.sections[0].body}</p>
            <p>Our designers, workshop and site supervisors work together, so you deal with one coordinator throughout your project.</p>
            <a className="underline" href="/material-standards">Materials we use</a>
          </div>
        </div>
        <div className="grid gap-4">
          {page.sections[1].items?.slice(0, 3).map(([title, copy]) => (
            <InfoCard key={title} title={title} copy={copy} />
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            page.sections[1].items![3],
            ["Company details", page.sections[3].body],
            ["Visit us", "Call before visiting so a designer can meet you. Rupandehi (by appointment, call 984-0801600)."],
          ].map(([title, copy]) => (
            <InfoCard key={title} title={title} copy={copy} />
          ))}
        </div>
      </section>

      <section className="bg-[#1a1614] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C9A84C]">Materials we trust</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Our furniture workshop</h2>
          </div>
          <p className="text-base leading-8 text-white/75">{page.sections[2].body}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C9A84C]">Grow More Interior</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1a1614] sm:text-4xl">Leadership and team</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map(([name, role, photo]) => (
            <div key={name} className="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
              {photo ? (
                <Image src={photo} alt={name} width={80} height={80}
                  className="mx-auto mb-4 h-20 w-20 rounded-full object-cover object-[center_20%]" />
              ) : (
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#e0d8cc] text-2xl font-extrabold text-[#1a1614]">
                  {name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                </div>
              )}
              <h3 className="text-lg font-bold text-[#1a1614]">{name}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#C9A84C]">{role}</p>
            </div>
          ))}
        </div>
      </section>
      <Callout />
    </main>
  );
}
