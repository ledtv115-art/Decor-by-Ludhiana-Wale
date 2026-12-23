"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp, scaleReveal, VIEWPORT_ONCE } from "@/lib/motion";

const STATS = [
  { value: "Bespoke", label: "Custom-Crafted Concepts" },
  { value: "8+", label: "Signature Event Verticals" },
  { value: "Ludhiana", label: "& Destinations in Punjab" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 lg:py-36 bg-ivory overflow-hidden"
    >
      {/* Subtle architectural watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-10 right-0 font-editorial italic text-[140px] sm:text-[220px] leading-none text-beige/30 tracking-tight"
      >
        Atelier
      </div>

      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Asymmetrical Image Composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="relative ml-0 sm:ml-10 mr-0 sm:mr-14"
            >
              {/* Offset Champagne Gold Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -left-5 w-full h-full border border-champagne/60 z-0"
              />
              <div className="relative z-10 aspect-[4/5] overflow-hidden bg-beige-light shadow-luxury">
                <img
                  src="/images/about-atelier.jpg"
                  alt="Artisan wedding decor styling with ivory roses, brass candles, and silk ribbons"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>

              {/* Vertical editorial label */}
              <div className="hidden sm:flex items-center gap-3 absolute -left-14 bottom-10 -rotate-90 origin-left z-20">
                <span className="w-8 h-px bg-champagne" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-midnight/70 whitespace-nowrap">
                  Crafted in Ludhiana
                </span>
              </div>
            </motion.div>

            {/* Floating Inset Image */}
            <motion.div
              variants={fadeUp}
              custom={0.22}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="hidden sm:block relative sm:absolute sm:-bottom-10 sm:right-2 z-20 w-[44%] max-w-[260px] aspect-[4/3] p-2 bg-ivory shadow-luxury-lg border border-beige"
            >
              <div className="w-full h-full overflow-hidden">
                <img
                  src="/images/sig-entrance.jpg"
                  alt="Luxury white floral arched wedding entrance lined with gold chairs"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-10">
            <motion.div
              variants={fadeUp}
              custom={0.05}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-10 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-dark font-medium">
                Our Story · About Us
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              custom={0.12}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-midnight font-normal"
            >
              Decor Designed Like{" "}
              <span className="italic text-champagne-dark">Living Poetry</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-7 text-[15px] sm:text-[16px] leading-[1.85] text-midnight/80 max-w-xl"
            >
              At <strong className="font-semibold text-midnight">Decor by Ludhiana Wale</strong>,
              we believe a celebration should never feel templated. Born in the
              heart of Ludhiana, our studio transforms open lawns, heritage
              courtyards, banquet halls, and private residences into atmospheric
              worlds where light, drapery, architecture, and fresh florals speak
              your family&apos;s story.
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={0.28}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-4 text-[15px] sm:text-[16px] leading-[1.85] text-midnight/75 max-w-xl"
            >
              Whether you envision a royal Punjabi wedding mandap glowing with
              thousands of candles, a sunlit marigold Haldi courtyard, or an
              understated modern reception stage, our creative team pairs
              thoughtful design concepts with seamless, on-time execution.
            </motion.p>

            {/* Minimalist Highlights Strip */}
            <motion.div
              variants={fadeUp}
              custom={0.35}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-10 pt-8 border-t border-beige grid grid-cols-3 gap-5 sm:gap-8"
            >
              {STATS.map((item) => (
                <div key={item.label}>
                  <p className="font-editorial text-2xl sm:text-3xl text-midnight">
                    {item.value}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-midnight/60 mt-1.5 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={0.42}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-3 pb-1.5 border-b border-midnight text-[11px] uppercase tracking-[0.25em] text-midnight hover:text-champagne-dark hover:border-champagne-dark transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="font-editorial italic text-lg text-champagne-dark">
                — Decor by Ludhiana Wale
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
