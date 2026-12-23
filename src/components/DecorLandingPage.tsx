"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { GalleryItem } from "@/lib/constants";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { SignatureSection } from "./SignatureSection";
import { ProcessSection } from "./ProcessSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { GallerySection } from "./GallerySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { LightboxModal } from "./LightboxModal";

export function DecorLandingPage() {
  const [selectedEventType, setSelectedEventType] = useState<string | undefined>(
    undefined
  );
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenGalleryLightbox = (
    items: GalleryItem[],
    startIndex: number
  ) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  };

  const handleOpenSingleImage = (
    src: string,
    title: string,
    subtitle: string
  ) => {
    setLightboxItems([
      {
        id: "spotlight",
        title,
        subtitle,
        category: "Stages & Entrances",
        image: src,
      },
    ]);
    setLightboxIndex(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-midnight flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={setSelectedEventType} />
          <SignatureSection onOpenImage={handleOpenSingleImage} />
          <ProcessSection />
          <WhyChooseUsSection />
          <GallerySection onOpenLightbox={handleOpenGalleryLightbox} />
          <TestimonialsSection />
          <ContactSection selectedEventType={selectedEventType} />
        </main>
        <Footer />
        <FloatingWhatsApp />

        <LightboxModal
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
