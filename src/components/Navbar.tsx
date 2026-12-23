"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/constants";
import { BrandMark } from "./BrandMark";
import { LUXURY_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Signature", href: "#signature" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-midnight/95 backdrop-blur-md border-b border-champagne/25 py-3 shadow-luxury"
            : "bg-gradient-to-b from-midnight-deep/80 via-midnight-deep/35 to-transparent border-b border-ivory/15 py-5"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a href="#top" aria-label="Decor by Ludhiana Wale Home">
            <BrandMark theme="light" />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] uppercase tracking-[0.22em] text-ivory/85 hover:text-champagne-light transition-colors duration-300"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-champagne transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.12em] text-champagne-light hover:text-ivory transition-colors"
            >
              <Phone className="w-3.5 h-3.5 stroke-[1.7]" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 border border-champagne/70 text-[10px] uppercase tracking-[0.24em] text-ivory hover:bg-champagne hover:text-midnight transition-all duration-300"
            >
              Book Decor
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-champagne/40 text-ivory hover:border-champagne transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 stroke-[1.6]" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-midnight text-ivory flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-champagne/20 pb-5">
              <BrandMark theme="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 border border-champagne/40 flex items-center justify-center text-ivory hover:border-champagne"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 stroke-[1.6]" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8" aria-label="Mobile">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45, ease: LUXURY_EASE }}
                  onClick={() => setMobileOpen(false)}
                  className="font-editorial text-3xl sm:text-4xl text-ivory hover:text-champagne transition-colors flex items-baseline gap-4"
                >
                  <span className="font-sans text-[11px] tracking-[0.22em] text-champagne">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-champagne/20 pt-6 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 py-3.5 border border-champagne/60 text-champagne-light text-xs uppercase tracking-[0.22em]"
              >
                <Phone className="w-4 h-4 stroke-[1.6]" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 py-3.5 bg-champagne text-midnight text-xs uppercase tracking-[0.22em] font-medium"
              >
                WhatsApp Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
