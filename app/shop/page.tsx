import Image from "next/image";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

const page = pages["/shop"];
export const metadata = createMetadata({ ...page, path: "/shop" });

const products = [
  ["Beds and side tables", "Made to fit your bedroom and storage needs.", "/interiors/bedroom-storage.webp"],
  ["TV units", "Custom units with concealed storage and wall panels.", "/interiors/living-storage.webp"],
  ["Dining tables and crockery units", "Made to the size of your dining space.", "/interiors/dining-light.webp"],
  ["Study tables", "Work surfaces and storage built to your measurements.", "/interiors/study.webp"],
  ["Walk-in storage", "Shelves and hanging space planned around your room.", "/interiors/closet.webp"],
  ["Custom storage", "Choose your size, board, finish and hardware.", "/interiors/wardrobe.webp"],
].map(([name, description, image]) => ({ name, description, image }));

export default function Shop() {
  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        {/* Header */}
        <p className="text-primary tracking-[0.3em] text-xs uppercase mb-6 font-medium text-center">
          Our workshop
        </p>
        <h1
          className="font-serif text-center mb-6 text-foreground font-normal"
          style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
        >
          Custom furniture,{" "}
          <span className="text-gradient-gold">made to measure</span>
        </h1>
        <p className="text-muted-foreground text-center max-w-xl mx-auto font-light leading-relaxed mb-20">
          {page.intro}
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {products.map((product) => (
            <div key={product.name} className="group">
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-5 bg-muted">
                <Image
                  src={product.image}
                  alt="Furniture design inspiration"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* CTA overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a href={`https://wa.me/9779840801600?text=${encodeURIComponent(`Hi Grow More Interior, I would like to enquire about ${product.name}.`)}`} className="btn-gold text-xs px-6 py-3 flex items-center gap-2">
                    <ShoppingBag size={14} />
                    Ask for a quote on WhatsApp
                  </a>
                </div>
              </div>

              {/* Meta */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5">
                  Made to measure
                </p>
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className="font-serif text-foreground font-normal leading-snug group-hover:text-primary transition-colors duration-300"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)" }}
                  >
                    {product.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bespoke CTA Banner */}
        <div className="glass glass-gold p-10 md:p-16 text-center">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-4 font-medium">
            Don&apos;t see what you&apos;re looking for?
          </p>
          <h2
            className="font-serif text-foreground mb-6 font-normal"
            style={{ fontSize: "clamp(1.5rem, 3.5vw, 3rem)" }}
          >
            How custom furniture{" "}
            <span className="text-gradient-gold">works</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto font-light mb-8 leading-relaxed">
            {page.sections[0].body} {page.sections[1].body}
          </p>
          <Link href="/enquiry" className="btn-gold group inline-flex">
            Get a free design and quote
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
