export type Destination = {
  slug: string;
  country: string;
  title: string;
  price: number;
  duration: string;
  rating: number;
  category: "Beach" | "Mountain" | "Adventure" | "Culture";
  image: string;
};

export const destinations: Destination[] = [
  { slug: "bali-paradise", country: "Indonesia", title: "Bali Paradise", price: 2700, duration: "7 Days/6 Nights", rating: 4.9, category: "Beach", image: "/images/destinations/image1.png" },
  { slug: "santorini-escape", country: "Greece", title: "Santorini Escape", price: 3200, duration: "6 Days/5 Nights", rating: 4.8, category: "Culture", image: "/images/destinations/image2.png" },
  { slug: "swiss-alps", country: "Switzerland", title: "Swiss Alps", price: 3800, duration: "8 Days/7 Nights", rating: 4.9, category: "Mountain", image: "/images/destinations/image3.png" },
  { slug: "kyoto-discovery", country: "Japan", title: "Kyoto Discovery", price: 2400, duration: "5 Days/4 Nights", rating: 4.7, category: "Culture", image: "/images/destinations/image4.png" },
  { slug: "amalfi-coast", country: "Italy", title: "Amalfi Coast", price: 2900, duration: "7 Days/6 Nights", rating: 4.8, category: "Beach", image: "/images/destinations/image5.png" },
  { slug: "patagonia-adventure", country: "Argentina", title: "Patagonia Adventure", price: 1900, duration: "6 Days/5 Nights", rating: 4.6, category: "Adventure", image: "/images/destinations/image6.png" },
];
