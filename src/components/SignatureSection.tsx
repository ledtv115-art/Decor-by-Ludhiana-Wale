"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Maximize2, MessageCircle } from "lucide-react";
import {
  SIGNATURE_DECORATIONS,
  getWhatsAppUrl,
  SignatureItem,
} from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface SignatureSectionProps {
  onOpenImage?: (src: string, title: string, subtitle: string) => void;
}

export function SignatureSection({ onOpenImage }: SignatureSectionProps) {
  const [activeId, setActiveId] = useState<string>(SIGNATURE_DECORATIONS[0].id);
  const activeItem: SignatureItem =
    SIGNATURE_DECORATIONS.find((item) => item.id === activeId) ??
    SIGNATURE_DECORATIONS[0];

  return (
    <section
      id="signature"
      className="relative py-24 sm:py-32 lg:py-36 bg-midnight text-ivory overflow-hidden"
    >
      {/* Subtle luxury radial lighting & grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-midnight-radial opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grain-overlay opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px gold-hairline"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-10 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-light">
                Portfolio Spotlight · Signature Decorations
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal text-ivory"
            >
              Iconic Spaces That{" "}
              <span className="italic gold-text-gradient">Stop Time</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 text-[15px] leading-[1.8] text-beige-light/85"
          >
            Explore our five signature creative expressions — from royal outdoor
            mandaps and luminous entrance tunnels to gilded banquet tablescapes.
          </motion.p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Selector Rail */}
          <div className="lg:col-span-4 flex flex-col border-t border-ivory/15">
            {SIGNATURE_DECORATIONS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group relative text-left py-6 px-3 sm:px-5 border-b border-ivory/15 transition-colors duration-300 ${
                    isActive
                      ? "bg-midnight-soft/60"
                      : "hover:bg-midnight-soft/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="signatureActiveBar"
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-champagne"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span
                        className={`text-[10px] uppercase tracking-[0.28em] block mb-1.5 transition-colors ${
                          isActive
                            ? "text-champagne-light"
                            : "text-ivory/45 group-hover:text-champagne/80"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span
                        className={`font-editorial text-2xl sm:text-[26px] transition-colors ${
                          isActive
                            ? "text-ivory italic"
                            : "text-ivory/75 group-hover:text-ivory"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-champagne translate-x-1"
                          : "text-ivory/35 group-hover:text-champagne group-hover:translate-x-0.5"
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            <div className="mt-8 px-3 sm:px-5">
              <a
                href={getWhatsAppUrl(
                  `Hello Decor by Ludhiana Wale! I loved your "${activeItem.title}" concept. Please share similar designs and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-champagne-light hover:text-ivory transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request {activeItem.title} Lookbook</span>
              </a>
            </div>
          </div>

          {/* Large Spotlight Frame */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="relative"
              >
                <div className="relative group aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-champagne/35 shadow-luxury-lg bg-midnight-deep">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover object-center transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/85 via-transparent to-midnight-deep/20" />

                  <button
                    type="button"
                    onClick={() =>
                      onOpenImage?.(
                        activeItem.image,
                        activeItem.title,
                        activeItem.description
                      )
                    }
                    className="absolute top-5 right-5 w-11 h-11 border border-champagne/70 bg-midnight/60 backdrop-blur-sm text-ivory flex items-center justify-center hover:bg-champagne hover:text-midnight transition-all duration-300"
                    aria-label={`View ${activeItem.title} fullscreen`}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.28em] text-champagne-light block mb-1">
                        {activeItem.location}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-4xl text-ivory">
                        {activeItem.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeItem.details.map((detail) => (
                        <span
                          key={detail}
                          className="text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 border border-champagne/40 bg-midnight/65 backdrop-blur-sm text-champagne-pale"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-[1.85] text-beige-light/85 max-w-2xl">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Supporting Thumbnail Strip */}
            <div className="mt-8 grid grid-cols-5 gap-3 sm:gap-4">
              {SIGNATURE_DECORATIONS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`relative aspect-[4/3] overflow-hidden border transition-all duration-300 ${
                      isActive
                        ? "border-champagne opacity-100 scale-[1.03]"
                        : "border-ivory/15 opacity-55 hover:opacity-90"
                    }`}
                    aria-label={`Select ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px gold-hairline"
      />
    </section>
  );
}
