"use client";

import Image from "next/image";
import { useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { galleryItems } from "@/data/site";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Gallery"
          title="A visual tasting of the room and the plate."
          description="Tap any image to open a full-screen lightbox. The gallery is designed to feel cinematic without losing the quiet elegance of the space."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/8 bg-white/[0.03] text-left"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-serif text-2xl text-white">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4" onClick={() => setActiveIndex(null)}>
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-sm text-white"
            >
              Close
            </button>
            <div className="relative aspect-[16/10]">
              <Image
                src={galleryItems[activeIndex].image}
                alt={galleryItems[activeIndex].title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}