"use client"

import InteractiveImageBentoGallery from "@/components/ui/bento-gallery"

const interiorItems = [
  {
    id: 1,
    title: "Living Room",
    desc: "TV units, wall panels, storage and lighting for your living room.",
    url: "/interiors/living-storage.webp",
    span: "md:col-span-2 md:row-span-2 min-h-[500px]",
  },
  {
    id: 2,
    title: "Master Bedroom",
    desc: "Beds, headboards, side tables and dressing units.",
    url: "/interiors/bedroom-light.webp",
    span: "md:row-span-1 min-h-[240px]",
  },
  {
    id: 3,
    title: "False Ceiling",
    desc: "Gypsum and PVC ceilings with cove and spot lighting.",
    url: "/interiors/accent.webp",
    span: "md:row-span-1 min-h-[240px]",
  },
  {
    id: 4,
    title: "Minimalist Kitchen",
    desc: "Plan the layout, shutter finishes and corner storage.",
    url: "/interiors/kitchen-detail.webp",
    span: "md:row-span-2 min-h-[500px]",
  },
  {
    id: 5,
    title: "Wardrobe Design",
    desc: "Sliding and hinged wardrobes, walk-in closets and lofts.",
    url: "/interiors/wardrobe.webp",
    span: "md:row-span-1 min-h-[240px]",
  },
  {
    id: 6,
    title: "Modern Dining",
    desc: "Dining tables and crockery units made to your measurements.",
    url: "/interiors/dining.webp",
    span: "md:col-span-1 md:row-span-1 min-h-[240px]",
  },
]

export default function InspirationGrid() {
  return (
    <div className="w-full antialiased py-24">
      <InteractiveImageBentoGallery
        imageItems={interiorItems}
        title="Inspiration for home interior designs"
        description="We design in any style you like. These are the styles our clients ask for most."
      />
    </div>
  )
}
