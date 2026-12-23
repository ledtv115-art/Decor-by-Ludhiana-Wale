"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2 } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], startIndex: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-10 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-dark font-medium">
                Visual Archive · Gallery
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-midnight font-normal"
            >
              Moments Framed in{" "}
              <span className="italic text-champagne-dark">Gold &amp; Bloom</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            custom={0.18}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="text-[15px] leading-[1.8] text-midnight/75 max-w-md lg:text-right"
          >
            Browse curated wedding mandaps, floral backdrops, sunlit Haldi
            courtyards, and intimate celebrations. Select any photograph to view
            it in detail.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 border-b border-beige pb-5 mb-12">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                  isActive
                    ? "text-midnight font-semibold"
                    : "text-midnight/55 hover:text-champagne-dark"
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="galleryFilterUnderline"
                    className="absolute bottom-[-21px] left-0 right-0 h-[2px] bg-champagne"
                    transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Masonry Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="break-inside-avoid group relative overflow-hidden bg-beige-light border border-beige/60 cursor-pointer shadow-sm hover:shadow-luxury transition-shadow duration-500"
                onClick={() => onOpenLightbox(filteredItems, idx)}
              >
                <div
                  className={`relative overflow-hidden ${
                    item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    className="w-full h-full object-cover object-center transition-transform duration-[950ms] ease-out group-hover:scale-110"
                  />

                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/90 via-midnight/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="pointer-events-none absolute inset-3 border border-champagne/0 group-hover:border-champagne/70 transition-all duration-400" />

                  <div className="absolute top-5 right-5 w-10 h-10 bg-midnight/70 backdrop-blur-sm border border-champagne/60 text-ivory flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <figcaption className="absolute inset-x-6 bottom-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-champagne-light block mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="font-editorial text-2xl text-ivory leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-beige-light/85 mt-1">
                      {item.subtitle}
                    </p>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
