"use client";


import { TestimonialsColumn } from "./ui/testimonials-columns-1";
import FadeIn from "./FadeIn";

const testimonials = [
  ["One team from design to handover", "Our designers, workshop and site supervisors work together. A single project coordinator is your contact throughout."],
  ["Free 3D design", "You see your kitchen or room in 3D and can change it before anything is made."],
  ["Materials you can check", "We name the brands we use, including Century and Namaste BWP plywood, Tera Wood WPC board and Hettich and Häfele hardware."],
  ["Progress you can see", "You get photo and video updates on WhatsApp at every major stage, and site visits whenever you need them."],
  ["Clear quotes", "Your quote lists what is included and what isn't, and VAT is included."],
  ["Written warranty", "Structural warranty of 10–15 years depending on the materials, written into your agreement."],
  ["Our workshop", "We make the furniture in our own workshop and install everything on site."],
  ["Areas we serve", "We work across the Kathmandu Valley: Kathmandu, Lalitpur and Bhaktapur."],
  ["After-sales support", "We hand over the finished space with care guidance and warranty details, and stay available for after-sales support."],
].map(([name, text]) => ({ name, text, image: "/gm-logo.png", role: "Grow More Interior" }));

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function TestimonialsSnippet() {
  return (
    <section className="bg-transparent py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-primary tracking-[0.3em] text-sm mb-4">Our approach</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-foreground font-normal">Why families choose Grow More</h2>
          </div>
        </FadeIn>

        {/* Testimonials Wall */}
        <div className="flex justify-center gap-6 mt-10 mask-[linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[540px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn 
            testimonials={secondColumn} 
            className="hidden md:block pt-12" 
            duration={19} 
          />
          <TestimonialsColumn 
            testimonials={thirdColumn} 
            className="hidden lg:block pt-24" 
            duration={17} 
          />
        </div>
      </div>
    </section>
  );
}
