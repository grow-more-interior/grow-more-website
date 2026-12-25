"use client";

const labels = ["Modular kitchens", "Full home interiors", "Wardrobes", "False ceilings", "Office and shop interiors", "Free 3D design", "250+ projects completed", "Kathmandu, Lalitpur, Bhaktapur"];
const items = [...labels, ...labels].flatMap(label => [label, "★"]);

export default function StatsTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track font-inktrap font-bold">
        {items.map((item, i) => (
          <span
            key={i}
            className={item === "★" ? "text-primary" : ""}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
