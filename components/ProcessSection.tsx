"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  ["Call or send your plan", "Call 984-0801600 or send your floor plan and photos on WhatsApp."],
  ["Site visit and measurement", "We visit, measure, and talk through how you use the space and what you need to store."],
  ["Free 3D design and quote", "You get a 3D design and an itemised quote. We revise both until you're happy."],
  ["Workshop production", "Cabinets, wardrobes and furniture are made in our workshop while site work goes on."],
  ["Installation", "Our team installs everything. A typical modular kitchen takes 20–25 days. A full home takes 3–4 months."],
  ["Handover", "We hand over the finished space with care guidance and warranty details, and we stay available for after-sales support."],
].map(([title, description], index) => ({ number: String(index + 1).padStart(2, "0"), title, description }));

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,22,20,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,22,20,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-4 font-medium">
            How We Work
          </p>
          <h2
            className="font-serif text-foreground font-normal"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            How a project{" "}
            <span className="text-gradient-gold">works</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

          <div className="space-y-16 lg:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  className={`lg:grid lg:grid-cols-2 lg:gap-16 items-center ${
                    isLeft ? "" : "lg:[direction:rtl]"
                  }`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div
                    className={`glass glass-gold p-8 md:p-10 mb-8 lg:mb-24 ${
                      isLeft ? "lg:[direction:ltr]" : "lg:[direction:ltr]"
                    }`}
                  >
                    <span
                      className="font-serif text-6xl md:text-7xl font-normal text-gradient-gold block mb-4"
                    >
                      {step.number}
                    </span>
                    <h3
                      className="font-serif text-foreground mb-4 font-normal"
                      style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Center dot for desktop */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div className="w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/30" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
