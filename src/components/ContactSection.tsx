"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS,
  EVENT_TYPE_OPTIONS,
  getWhatsAppUrl,
} from "@/lib/constants";
import { fadeUp, LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface ContactSectionProps {
  selectedEventType?: string;
}

export function ContactSection({ selectedEventType }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedEventType && EVENT_TYPE_OPTIONS.includes(selectedEventType)) {
      setEventType(selectedEventType);
      setSubmitted(false);
    }
  }, [selectedEventType]);

  const buildCustomMessage = () => {
    return [
      "Hello Decor by Ludhiana Wale! I would like to enquire about event decoration.",
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || "To be confirmed"}`,
      `Location: ${location || "Ludhiana"}`,
      `Requirements: ${requirements || "Please share your designs and packages."}`,
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setEventDate("");
    setLocation("");
    setRequirements("");
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="w-10 h-px bg-champagne" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-champagne-dark font-medium">
              Begin Your Celebration · Contact Us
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
            Let&apos;s Design Something{" "}
            <span className="italic text-champagne-dark">Unforgettable</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Details + Map */}
          <motion.div
            variants={fadeUp}
            custom={0.12}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="border-t border-beige pt-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-champagne/60 flex items-center justify-center text-champagne-dark">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                    Studio Address
                  </p>
                  <p className="text-[15px] leading-[1.75] text-midnight/85 mt-1">
                    {BUSINESS.name}
                    <br />
                    {BUSINESS.address}
                  </p>
                  <a
                    href={BUSINESS.mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-champagne-dark hover:text-midnight mt-2 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-champagne/60 flex items-center justify-center text-champagne-dark">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                    Phone &amp; Bookings
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-editorial text-2xl text-midnight hover:text-champagne-dark transition-colors block mt-1"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-midnight text-ivory text-[10px] uppercase tracking-[0.22em] hover:bg-champagne hover:text-midnight transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-champagne text-midnight text-[10px] uppercase tracking-[0.22em] hover:bg-champagne transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-champagne/60 flex items-center justify-center text-champagne-dark">
                  <Clock className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                    Consultation Hours
                  </p>
                  <p className="text-[15px] text-midnight/80 mt-1">
                    {BUSINESS.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="relative p-2 bg-ivory border border-champagne/50 shadow-luxury">
              <div className="aspect-[16/10] w-full overflow-hidden bg-beige-light">
                <iframe
                  title="Decor by Ludhiana Wale location map"
                  src={BUSINESS.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Luxury Enquiry Form */}
          <motion.div
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7 relative bg-midnight text-ivory p-7 sm:p-11 lg:p-12 shadow-luxury-lg border border-champagne/30"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-champagne/15"
            />

            <div className="relative z-10">
              <h3 className="font-editorial text-3xl text-ivory">
                Book Your Consultation
              </h3>
              <p className="text-[14px] text-beige-light/75 mt-2">
                Share your celebration details and our design team will prepare
                curated concepts and package options for you.
              </p>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Gurpreet Singh"
                          className="w-full bg-transparent border-b border-ivory/25 py-3 text-[15px] text-ivory placeholder:text-ivory/35 focus:outline-none focus:border-champagne transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-transparent border-b border-ivory/25 py-3 text-[15px] text-ivory placeholder:text-ivory/35 focus:outline-none focus:border-champagne transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="enquiry-event"
                          className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                        >
                          Event Type *
                        </label>
                        <select
                          id="enquiry-event"
                          required
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="w-full bg-midnight border-b border-ivory/25 py-3 text-[15px] text-ivory focus:outline-none focus:border-champagne transition-colors"
                        >
                          {EVENT_TYPE_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="bg-midnight text-ivory"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-date"
                          className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                        >
                          Event Date *
                        </label>
                        <input
                          id="enquiry-date"
                          type="date"
                          required
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full bg-transparent border-b border-ivory/25 py-3 text-[15px] text-ivory [color-scheme:dark] focus:outline-none focus:border-champagne transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                      >
                        Venue / Location *
                      </label>
                      <input
                        id="enquiry-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Resort, Banquet Hall or Residence in Ludhiana"
                        className="w-full bg-transparent border-b border-ivory/25 py-3 text-[15px] text-ivory placeholder:text-ivory/35 focus:outline-none focus:border-champagne transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-req"
                        className="block text-[10px] uppercase tracking-[0.24em] text-champagne-light mb-2"
                      >
                        Decoration Requirements
                      </label>
                      <textarea
                        id="enquiry-req"
                        rows={4}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Tell us about your preferred theme, colour palette, guest count, or specific elements like mandap, entrance, stage or lighting..."
                        className="w-full bg-transparent border-b border-ivory/25 py-3 text-[15px] text-ivory placeholder:text-ivory/35 focus:outline-none focus:border-champagne transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-4 bg-champagne text-midnight text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-champagne-light transition-colors shadow-gold"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </button>

                      <a
                        href={getWhatsAppUrl(buildCustomMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-champagne/65 text-champagne-light text-[11px] uppercase tracking-[0.22em] hover:bg-ivory hover:text-midnight hover:border-ivory transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send on WhatsApp</span>
                      </a>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="mt-10 py-10 px-6 border border-champagne/40 bg-midnight-deep/60 text-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-champagne mx-auto mb-5 stroke-[1.3]" />
                    <h4 className="font-editorial text-3xl text-ivory">
                      Thank You, {name}!
                    </h4>
                    <p className="text-[14.5px] leading-[1.8] text-beige-light/85 mt-3 max-w-md mx-auto">
                      Your enquiry for{" "}
                      <span className="text-champagne-light">{eventType}</span>{" "}
                      has been prepared. For the fastest response, share this
                      brief directly with our team on WhatsApp or call us now.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={getWhatsAppUrl(buildCustomMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-champagne text-midnight text-[10px] uppercase tracking-[0.24em] font-semibold hover:bg-champagne-light transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Brief on WhatsApp</span>
                      </a>
                      <a
                        href={BUSINESS.phoneHref}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-champagne/60 text-ivory text-[10px] uppercase tracking-[0.24em] hover:bg-ivory hover:text-midnight transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call {BUSINESS.phoneDisplay}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 text-[10px] uppercase tracking-[0.24em] text-ivory/55 hover:text-champagne-light underline underline-offset-4 transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
