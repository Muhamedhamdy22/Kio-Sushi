"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { menuCategories, menuItems } from "@/data/site";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof menuCategories)[number]>("All");

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") {
      return menuItems;
    }

    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Menu"
          title="Seasonal selections, structured by craving."
          description="Browse rolls, sashimi, nigiri, appetizers, and drinks. Every item is plated to feel refined, balanced, and visually precise."
        />

        <div className="flex flex-wrap gap-3">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "border-gold/55 bg-gold/18 text-gold"
                  : "border-white/10 bg-white/4 text-white/72 hover:border-gold/25 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => (
            <article key={`${item.category}-${item.name}`} className="glass-panel overflow-hidden rounded-[1.75rem]">
              <div className="relative h-60">
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-gold/80">{item.category}</p>
                    <h3 className="mt-2 font-serif text-3xl text-white">{item.name}</h3>
                  </div>
                  <p className="font-serif text-3xl text-gold">{item.price}</p>
                </div>
                <p className="text-sm leading-7 text-white/68">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}