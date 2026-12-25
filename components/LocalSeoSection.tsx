import Link from "next/link";

import { pages } from "@/app/data/rewrite";

const home = pages["/"];
const serviceAreas = ["Kathmandu", "Lalitpur", "Bhaktapur", "Rupandehi"];
const localServices = [
  { title: "250+ projects completed", copy: "Our team has worked in interiors since 2012. Grow More Interior Pvt. Ltd. was registered in 2022." },
  { title: "100+ designers, supervisors and craftsmen", copy: "One project coordinator is your contact throughout." },
  { title: "Free 3D design before you decide", copy: "You see your kitchen or room in 3D and can change it before anything is made." },
];
const faqs = home.faq ?? [];

export default function LocalSeoSection() {
  return (
    <section className="bg-[#f7f4ee] px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#9b7b2f]">
            Interior design and build, Kathmandu
          </p>
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-[#1a1614] sm:text-4xl lg:text-5xl">
            {home.sections[0].title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-700">
            {home.sections[0].body}
          </p>
          <p className="mt-4 text-sm leading-7 text-gray-700">{home.sections[1].body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#c9a84c]/40 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6b5524]"
              >
                {area}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/enquiry" className="rounded-full bg-[#1a1614] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#2a2420]">
              Get a free quote
            </Link>
            <Link href="/projects" className="rounded-full border border-[#1a1614]/20 px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#1a1614] transition hover:border-[#c9a84c] hover:text-[#8a6b23]">
              See all projects
            </Link>
          </div>
        </div>

        <div className="grid gap-5">
          {localServices.map((service) => (
            <article key={service.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1614]">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">{service.copy}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-[#1a1614]/10 pt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1614]">
          Questions people ask us
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {faqs.map(([question, answer]) => (
            <article key={question} className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#1a1614]">{question}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">{answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
