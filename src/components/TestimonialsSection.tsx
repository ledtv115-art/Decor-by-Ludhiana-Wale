"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [paused]);

  const active = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-24 sm:py-32 bg-midnight text-ivory overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-midnight-radial"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grain-overlay opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px gold-hairline"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="inline-flex items-center gap-3 mb-5"
        >
          <span className="w-10 h-px bg-champagne" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-light">
            Client Stories · Testimonials
          </span>
          <span className="w-10 h-px bg-champagne" />
        </motion.div>

        <motion.h2
          variants={fadeUp}
          custom={0.08}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="font-editorial text-4xl sm:text-5xl font-normal text-ivory mb-12"
        >
          Words From{" "}
          <span className="italic gold-text-gradient">Cherished Families</span>
        </motion.h2>

        {/* Quote Stage */}
        <div className="relative border border-champagne/30 bg-midnight-deep/40 backdrop-blur-sm px-6 sm:px-14 py-12 sm:py-16">
          {/* Corner accents */}
          <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-champagne" />
          <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-champagne" />
          <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-champagne" />
          <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-champagne" />

          <Quote className="w-10 h-10 text-champagne/55 mx-auto mb-6 stroke-[1.1]" />

          <div className="min-h-[190px] sm:min-h-[175px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center gap-1 mb-5 text-champagne">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 fill-champagne stroke-champagne"
                    />
                  ))}
                </div>

                <blockquote className="font-editorial italic text-xl sm:text-2xl md:text-[27px] leading-[1.55] text-ivory/95 max-w-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-col items-center">
                  <p className="text-sm uppercase tracking-[0.22em] text-champagne-light font-medium">
                    {active.name}
                  </p>
                  <p className="text-[12px] tracking-[0.14em] text-beige-light/70 mt-1">
                    {active.event} · {active.location}
                  </p>
                  {active.sample && (
                    <span className="mt-3 text-[9px] uppercase tracking-[0.26em] text-ivory/45 border border-ivory/15 px-3 py-1">
                      Sample Client Review
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() =>
              setIndex(
                (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              )
            }
            className="w-11 h-11 rounded-full border border-champagne/55 text-champagne-light flex items-center justify-center hover:bg-champagne hover:text-midnight transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-champagne"
                    : "w-2 bg-ivory/25 hover:bg-champagne/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev + 1) % TESTIMONIALS.length)
            }
            className="w-11 h-11 rounded-full border border-champagne/55 text-champagne-light flex items-center justify-center hover:bg-champagne hover:text-midnight transition-colors"
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px gold-hairline"
      />
    </section>
  );
}
