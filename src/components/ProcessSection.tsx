"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Palette, Sparkles, PartyPopper } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

const ICONS = [Compass, Palette, Sparkles, PartyPopper];

export function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="w-10 h-px bg-champagne" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-dark font-medium">
              How We Work · Our Creative Process
            </span>
            <span className="w-10 h-px bg-champagne" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-midnight font-normal"
          >
            From First Sketch to{" "}
            <span className="italic text-champagne-dark">Grand Reveal</span>
          </motion.h2>
        </div>

        {/* Animated Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Desktop horizontal golden line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[46px] left-[8%] right-[8%] h-px bg-beige"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScale }}
            className="hidden lg:block absolute top-[46px] left-[8%] right-[8%] h-[1.5px] bg-champagne origin-left"
          />

          {/* Mobile vertical golden line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-4 bottom-4 left-[35px] w-px bg-beige"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="lg:hidden absolute top-4 bottom-4 left-[35px] w-[1.5px] bg-champagne origin-top"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = ICONS[idx] ?? Sparkles;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.12,
                    ease: LUXURY_EASE,
                  }}
                  className="relative flex lg:flex-col items-start lg:items-center gap-6 lg:gap-0 lg:text-center group"
                >
                  {/* Node */}
                  <div className="relative shrink-0 w-[72px] h-[72px] lg:w-[92px] lg:h-[92px] flex items-center justify-center">
                    <div className="absolute inset-0 rotate-45 border border-champagne/70 bg-ivory transition-transform duration-500 group-hover:rotate-[135deg] group-hover:border-midnight" />
                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-champagne-dark stroke-[1.4] transition-colors group-hover:text-midnight" />
                    </div>
                  </div>

                  {/* Text block */}
                  <div className="lg:mt-8 max-w-sm">
                    <span className="font-editorial italic text-sm tracking-[0.18em] text-champagne-dark">
                      Chapter {item.step}
                    </span>
                    <h3 className="font-editorial text-3xl text-midnight mt-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[12px] uppercase tracking-[0.18em] text-midnight/60 mt-2">
                      {item.summary}
                    </p>
                    <p className="text-[14.5px] leading-[1.78] text-midnight/75 mt-4">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
