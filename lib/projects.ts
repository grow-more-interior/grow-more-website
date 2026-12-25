export const projects = [
  {
    id: "3bhk-apartment-kathmandu",
    title: "3BHK apartment in Kathmandu",
    category: "Full homes",
    location: "Kathmandu Valley",
    scope: "Modular kitchen, wardrobes, TV unit and false ceiling",
    image: "/interiors/living.webp",
  },
  { id: "modular-kitchen", title: "Modular kitchen", category: "Kitchens", image: "/interiors/kitchen.webp" },
  { id: "wardrobes", title: "Wardrobe design", category: "Wardrobes", image: "/interiors/wardrobe.webp" },
  { id: "office-fit-out", title: "Office and shop interiors", category: "Offices and shops", image: "/interiors/office.webp" },
];

export function projectLink(id: string) {
  return id === "3bhk-apartment-kathmandu" ? `/projects/${id}` : `/services/${id}`;
}
