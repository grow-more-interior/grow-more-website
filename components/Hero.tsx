"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[600px] h-[calc(100vh-80px)] lg:h-[calc(100vh-124px)] overflow-hidden flex items-center bg-[#0e0c0a]">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.webp"
          alt="Interior design inspiration"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
        {/* Elegant Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
        <div className="max-w-xl space-y-6 text-center md:text-left mx-auto md:mx-0">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1 rounded-full">
            Interior design and build, Kathmandu
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Interior design company <br />
            <span className="text-[#C9A84C]">in Kathmandu</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
            We design and build modular kitchens, wardrobes, false ceilings and complete home interiors, from the first 3D drawing to handover. One team, one point of contact, free 3D design.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="tel:+9779840801600"
              className="px-6 py-3 bg-[#C9A84C] hover:bg-[#a8893c] text-gray-900 rounded-md text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#C9A84C]/20"
            >
              Call 984-0801600
            </a>
            <a
              href="/enquiry"
              className="px-6 py-3 border border-white/30 hover:border-white text-white rounded-md text-xs font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-sm"
            >
              Get a free quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
