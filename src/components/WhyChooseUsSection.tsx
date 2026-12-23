"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Ruler, Eye, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US, BUSINESS } from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

const PILLAR_ICONS = [Sparkles, Ruler, Eye, ShieldCheck];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-24 sm:py-32 bg-beige-light/45 border-y border-beige"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Editorial Midnight Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="lg:col-span-5 relative bg-midnight text-ivory p-8 sm:p-12 flex flex-col justify-between overflow-hidden shadow-luxury"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full border border-champagne/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-champagne/20"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-champagne" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-champagne-light">
                  The Studio Promise
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-normal">
                Why Families Across Ludhiana{" "}
                <span className="italic text-champagne-light">Trust Us</span>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.85] text-beige-light/85">
                Great decor isn&apos;t just about abundant flowers — it is
                proportion, lighting warmth, disciplined timing, and an eye for
                the tiniest finishing detail guests remember for years.
              </p>
            </div>

            <div className="relative z-10 mt-10 pt-7 border-t border-ivory/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-light">
                  Direct Consultation
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-editorial text-2xl text-ivory hover:text-champagne-light transition-colors mt-1 block"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-champagne/70 text-[10px] uppercase tracking-[0.24em] text-champagne-light hover:bg-champagne hover:text-midnight transition-all duration-300"
              >
                Plan Your Event
              </a>
            </div>
          </motion.div>

          {/* Right 2x2 Architectural Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Sparkles;
              return (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                  custom={idx * 0.08}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="group relative bg-ivory p-8 border border-beige hover:border-champagne transition-all duration-400 hover:-translate-y-1 shadow-sm hover:shadow-luxury flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 border border-champagne/55 flex items-center justify-center text-champagne-dark group-hover:bg-midnight group-hover:text-champagne-light group-hover:border-midnight transition-all duration-300">
                        <Icon className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <span className="font-editorial italic text-2xl text-beige-dark group-hover:text-champagne transition-colors">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl text-midnight mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.78] text-midnight/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 h-px w-10 bg-champagne/60 group-hover:w-20 transition-all duration-500" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
