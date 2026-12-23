"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/constants";
import { LUXURY_EASE } from "@/lib/motion";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-midnight-deep"
    >
      {/* Full-bleed cinematic photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.04 }}
        transition={{ duration: 1.8, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-royal.jpg"
          alt="Luxury royal wedding mandap and floral stage decorated with chandeliers and warm lights by Decor by Ludhiana Wale"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric midnight gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-deep/80 via-midnight/50 to-midnight-deep/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight-deep/75 via-transparent to-midnight-deep/60" />

      {/* Subtle architectural editorial frame */}
      <div className="pointer-events-none hidden sm:block absolute inset-6 lg:inset-9 border border-champagne/20" />
      <div className="pointer-events-none hidden sm:block absolute top-6 left-6 lg:top-9 lg:left-9 w-8 h-8 border-t border-l border-champagne/80" />
      <div className="pointer-events-none hidden sm:block absolute top-6 right-6 lg:top-9 lg:right-9 w-8 h-8 border-t border-r border-champagne/80" />
      <div className="pointer-events-none hidden sm:block absolute bottom-6 left-6 lg:bottom-9 lg:left-9 w-8 h-8 border-b border-l border-champagne/80" />
      <div className="pointer-events-none hidden sm:block absolute bottom-6 right-6 lg:bottom-9 lg:right-9 w-8 h-8 border-b border-r border-champagne/80" />

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-28 pb-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: LUXURY_EASE }}
          className="inline-flex items-center gap-3 mb-7"
        >
          <span className="h-px w-8 sm:w-12 bg-champagne/75" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-champagne-light">
            Ludhiana, Punjab · Bespoke Wedding &amp; Event Studio
          </span>
          <span className="h-px w-8 sm:w-12 bg-champagne/75" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.3, ease: LUXURY_EASE }}
          className="font-editorial text-[2.35rem] leading-[1.1] sm:text-[3.7rem] md:text-[4.45rem] lg:text-[5rem] tracking-[0.02em] text-ivory font-normal"
        >
          WE TURN YOUR DREAMS
          <br />
          INTO{" "}
          <span className="italic font-normal text-champagne-light">
            BEAUTIFUL
          </span>{" "}
          CELEBRATIONS.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: LUXURY_EASE }}
          className="font-editorial italic text-xl sm:text-2xl md:text-[26px] text-beige-light mt-6 tracking-[0.01em]"
        >
          {BUSINESS.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.68, ease: LUXURY_EASE }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-champagne text-midnight text-[11px] uppercase tracking-[0.26em] font-semibold hover:bg-champagne-light transition-all duration-300 shadow-gold"
          >
            <span>Book Your Decor</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-midnight/45 backdrop-blur-sm border border-champagne/70 text-ivory text-[11px] uppercase tracking-[0.26em] hover:bg-ivory hover:text-midnight transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 text-champagne" />
            <span>WhatsApp Us</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.92 }}
          className="mt-8 flex items-center justify-center"
        >
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-ivory/80 hover:text-champagne-light transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-champagne" />
            <span>Call Now · {BUSINESS.phoneDisplay}</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.8 }}
        className="hidden sm:flex flex-col items-center gap-3 absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-champagne-light/90 hover:text-ivory transition-colors"
      >
        <span className="text-[9px] uppercase tracking-[0.34em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-champagne to-transparent"
        />
      </motion.a>
    </section>
  );
}
