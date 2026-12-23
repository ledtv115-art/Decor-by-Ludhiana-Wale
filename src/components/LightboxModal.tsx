"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { GalleryItem, getWhatsAppUrl } from "@/lib/constants";
import { LUXURY_EASE } from "@/lib/motion";

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex!] : null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && items.length > 1) {
        onNavigate((currentIndex! + 1) % items.length);
      }
      if (e.key === "ArrowLeft" && items.length > 1) {
        onNavigate((currentIndex! - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] bg-midnight-deep/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between border-b border-ivory/10 pb-4 text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-champagne-light">
              <span>
                {String(currentIndex! + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className="w-6 h-px bg-champagne/60" />
              <span className="hidden sm:inline text-ivory/75">
                {activeItem.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 border border-champagne/60 flex items-center justify-center text-ivory hover:bg-champagne hover:text-midnight transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex! - 1 + items.length) % items.length)
                }
                className="hidden sm:flex absolute left-2 lg:left-6 z-10 w-12 h-12 rounded-full border border-champagne/60 bg-midnight/70 text-ivory items-center justify-center hover:bg-champagne hover:text-midnight transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.id + activeItem.image}
                src={activeItem.image}
                alt={activeItem.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.38, ease: LUXURY_EASE }}
                className="max-h-[68vh] max-w-full w-auto object-contain border border-champagne/30 shadow-luxury-lg"
              />
            </AnimatePresence>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex! + 1) % items.length)}
                className="hidden sm:flex absolute right-2 lg:right-6 z-10 w-12 h-12 rounded-full border border-champagne/60 bg-midnight/70 text-ivory items-center justify-center hover:bg-champagne hover:text-midnight transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & WhatsApp Action */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-ivory/10 pt-4 text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-ivory">
                {activeItem.title}
              </h3>
              <p className="text-[13.5px] text-beige-light/80 mt-0.5">
                {activeItem.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {items.length > 1 && (
                <div className="flex sm:hidden items-center gap-2 mr-auto">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        (currentIndex! - 1 + items.length) % items.length
                      )
                    }
                    className="w-10 h-10 border border-champagne/50 flex items-center justify-center text-ivory"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((currentIndex! + 1) % items.length)
                    }
                    className="w-10 h-10 border border-champagne/50 flex items-center justify-center text-ivory"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <a
                href={getWhatsAppUrl(
                  `Hello Decor by Ludhiana Wale! I saw "${activeItem.title}" in your gallery and would love to enquire about a similar decoration setup.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-champagne text-midnight text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-champagne-light transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire This Look</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
