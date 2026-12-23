"use client";

import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, SERVICES } from "@/lib/constants";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative bg-midnight-deep text-ivory border-t border-champagne/35">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#top" aria-label="Decor by Ludhiana Wale">
              <BrandMark theme="light" />
            </a>
            <p className="font-editorial italic text-xl text-champagne-light mt-6">
              {BUSINESS.tagline}
            </p>
            <p className="text-[14px] leading-[1.8] text-beige-light/75 mt-3 max-w-sm">
              Bespoke wedding mandaps, floral stages, intimate celebrations, and
              luxury event artistry handcrafted in Ludhiana, Punjab.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-champagne text-midnight text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-champagne-light transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-champagne/60 text-champagne-light text-[10px] uppercase tracking-[0.22em] hover:bg-ivory hover:text-midnight transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-champagne-light mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-[14px] text-beige-light/80">
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Services", href: "#services" },
                { label: "Signature Decor", href: "#signature" },
                { label: "Creative Process", href: "#process" },
                { label: "Gallery", href: "#gallery" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-champagne-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-champagne-light mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-[14px] text-beige-light/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-champagne-light transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-champagne-light mb-5">
              Visit &amp; Connect
            </h3>
            <div className="space-y-4 text-[14px] text-beige-light/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-1 stroke-[1.6]" />
                <p className="leading-[1.7]">{BUSINESS.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-champagne shrink-0 stroke-[1.6]" />
                <a
                  href={BUSINESS.phoneHref}
                  className="text-ivory font-medium tracking-[0.06em] hover:text-champagne-light transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-beige-light/55">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase text-[10px] text-champagne/80">
            Luxury Event &amp; Wedding Styling · Ludhiana, Punjab
          </p>
        </div>
      </div>
    </footer>
  );
}
