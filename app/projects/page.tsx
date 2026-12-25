"use client";

import { pages } from "../data/rewrite";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { projects as allProjects, projectLink } from "@/lib/projects";

const categories = ["All", "Kitchens", "Full homes", "Wardrobes", "Offices and shops"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        {/* Header */}
        <p className="text-primary tracking-[0.3em] text-xs uppercase mb-6 font-medium text-center">
          Portfolio
        </p>
        <h1
          className="font-serif text-center mb-6 text-foreground font-normal"
          style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
        >
          Our{" "}
          <span className="text-gradient-gold">projects</span>
        </h1>
        <p className="text-muted-foreground text-center max-w-xl mx-auto font-light leading-relaxed mb-16">
          {pages["/projects"].intro}
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`uppercase tracking-widest text-xs font-medium transition-all duration-300 px-6 py-2.5 rounded-full border ${
                activeCategory === cat
                  ? "bg-primary text-black border-primary"
                  : "border-border text-muted-foreground hover:border-primary hover:text-foreground bg-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link
                  href={projectLink(project.id)}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} design inspiration`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Top tag */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] uppercase tracking-widest text-white/60 border border-white/20 rounded-full px-3 py-1">
                      {project.scope ? "Case study" : "Design ideas"}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                      <ArrowUpRight size={16} className="text-black" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-primary tracking-widest text-[10px] uppercase mb-1.5 font-medium">
                      {project.scope ? "Design inspiration" : project.category}
                    </p>
                    <h3 className="font-serif text-white font-normal" style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}>
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <section className="mt-20 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-primary tracking-[0.3em] text-xs uppercase mb-4 font-medium">
              Portfolio Scope
            </p>
            <h2 className="text-foreground text-3xl md:text-4xl font-bold tracking-tight">
              What’s included in a full project
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Full home interior", "Kitchen, wardrobes, TV unit, beds, false ceiling and lighting for 2BHK and 3BHK apartments and houses."],
              ["Office, shop and restaurant", "Workstations, cabins, reception areas, retail display and café interiors."],
              ["Workshop production", "Cabinets, wardrobes and furniture are made in our workshop while site work goes on."],
              ["Handover", "We hand over the finished space with care guidance and warranty details."],
            ].map(([title, copy]) => (
              <article key={title} className="glass glass-gold p-6">
                <h3 className="text-foreground text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <CTASection />
    </div>
  );
}
