export const siteNavigation = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

export const restaurantHighlights = [
  {
    label: "12+ years",
    description: "Chef-led omakase experiences shaped by Tokyo technique and Pacific Northwest sourcing.",
  },
  {
    label: "Seasonal menu",
    description: "Rotating fish, delicate appetizers, and a sake list curated to pair beautifully with each course.",
  },
  {
    label: "Private dining",
    description: "Quiet booths and an intimate counter for date nights, celebrations, and business dinners.",
  },
];

export const aboutStory = {
  heading: "A House Built on Precision and Warmth",
  description:
    "Koi Sushi pairs the discipline of traditional Japanese technique with a luxurious, contemporary dining room. Every plate is composed to feel serene, balanced, and memorable.",
  chef: {
    name: "Chef Mohamed Hamdy",
    bio: "Raised between Osaka and Vancouver, Chef Mohamed trained in edomae sushi before leading acclaimed kitchens across the West Coast. His philosophy is simple: exceptional rice, pristine fish, and no unnecessary noise.",
  },
  philosophy:
    "We source by season, serve with restraint, and elevate every detail so the food remains the focus.",
};

export const menuCategories = ["All", "Sushi Rolls", "Sashimi", "Nigiri", "Appetizers", "Drinks"] as const;

export const menuItems = [
  {
    category: "Sushi Rolls",
    name: "Midnight Dragon Roll",
    description: "Snow crab, avocado, tempura shrimp, and spicy eel glaze with gold tobiko.",
    price: "$26",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Sushi Rolls",
    name: "Imperial Citrus Roll",
    description: "Hamachi, cucumber, shiso, and yuzu kosho with a bright citrus finish.",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Sashimi",
    name: "Artisan Sashimi Flight",
    description: "Chef's selection of the day's best cuts, served with freshly grated wasabi.",
    price: "$34",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Nigiri",
    name: "Toro Nigiri Duo",
    description: "Fatty tuna with warm rice and a whisper of aged soy.",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Appetizers",
    name: "Truffle Edamame",
    description: "Seared edamame tossed in truffle salt, sesame, and citrus zest.",
    price: "$12",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Appetizers",
    name: "Crispy Agedashi Tofu",
    description: "Silken tofu in a light dashi broth with scallion and shaved nori.",
    price: "$14",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Drinks",
    name: "House Junmai Sake",
    description: "Dry, aromatic sake with melon notes and a clean mineral finish.",
    price: "$16",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Drinks",
    name: "Yuzu Spritz",
    description: "Sparkling yuzu, elderflower, and a touch of mint over crushed ice.",
    price: "$13",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
  },
];

export const galleryItems = [
  {
    title: "Omakase counter",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Toro nigiri",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Signature roll",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Sashimi flight",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cocktail service",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Private dining",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  },
];

export const testimonials = [
  {
    name: "Amelia R.",
    role: "Frequent diner",
    quote:
      "The room is quiet, the fish is pristine, and the pacing feels luxurious. Easily one of the best sushi experiences in the city.",
  },
  {
    name: "Daniel K.",
    role: "Corporate host",
    quote:
      "Our private dinner felt impeccable from the first greeting to the final pour of sake. The service is exactly what high-end dining should be.",
  },
  {
    name: "Sofia M.",
    role: "Weekend guest",
    quote:
      "The AI assistant helped us find gluten-free options before we arrived and made the reservation process effortless.",
  },
];

export const contactDetails = {
  address: "128 Harbor Avenue, Seattle, WA 98101",
  phone: "+1 (206) 555-0188",
  email: "reservations@koisushi.com",
  hours: [
    "Mon-Thu: 5:00 PM - 10:00 PM",
    "Fri-Sat: 5:00 PM - 11:00 PM",
    "Sunday: 5:00 PM - 9:30 PM",
  ],
  mapQuery: "Koi Sushi Seattle WA",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "X", href: "https://x.com" },
    { label: "OpenTable", href: "https://opentable.com" },
  ],
};

export const defaultAssistantMessages = [
  "Hello, I’m your Koi Sushi assistant. I can help with menu recommendations, allergens, and reservations.",
];