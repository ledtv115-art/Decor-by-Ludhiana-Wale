"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, ServiceItem } from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface ServicesSectionProps {
  onSelectService?: (eventType: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleEnquire = (service: ServiceItem) => {
    onSelectService?.(service.eventValue);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-ivory-warm border-t border-beige/70"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-10 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-dark font-medium">
                Curated Expertise · Our Services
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
              Every Celebration,{" "}
              <span className="italic text-champagne-dark">Artfully Staged</span>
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
            From grand Punjabi weddings and luminous reception stages to
            intimate showers and corporate galas — each setup is conceived from
            scratch around your venue and mood.
          </motion.p>
        </div>

        {/* Staggered Premium Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.75,
                delay: (idx % 4) * 0.08,
                ease: LUXURY_EASE,
              }}
              className={`group flex flex-col ${
                idx % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => handleEnquire(service)}
                className="relative text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                aria-label={`Enquire about ${service.title}`}
              >
                <div className="relative aspect-[1/1] w-full overflow-hidden bg-midnight/10 shadow-sm">
                  <img
                    src={service.image}
                    alt={`${service.title} by Decor by Ludhiana Wale`}
                    className="w-full h-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />

                  {/* Subtle hover vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/85 via-midnight/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />

                  {/* Inner animated champagne gold border */}
                  <div className="pointer-events-none absolute inset-3 border border-champagne/0 group-hover:border-champagne/75 transition-all duration-500" />

                  {/* Top index pill */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="font-editorial italic text-sm text-champagne-light drop-shadow">
                      {service.index}
                    </span>
                    <span className="w-5 h-px bg-champagne/70" />
                  </div>

                  {/* Hover reveal highlights */}
                  <div className="absolute inset-x-5 bottom-5 flex flex-col gap-2.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                      {service.highlights.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] uppercase tracking-[0.18em] px-2.5 py-1 bg-midnight/75 backdrop-blur-sm text-champagne-pale border border-champagne/35"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-ivory">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-champagne-light">
                        {service.subtitle}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-champagne/70 flex items-center justify-center bg-midnight/40 group-hover:bg-champagne group-hover:text-midnight transition-colors duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              <div className="pt-5 flex-1 flex flex-col border-b border-beige pb-5 group-hover:border-champagne transition-colors duration-300">
                <h3 className="font-editorial text-2xl text-midnight group-hover:text-champagne-dark transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-midnight/70 flex-1">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleEnquire(service)}
                  className="mt-4 self-start inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-midnight/80 hover:text-champagne-dark transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
