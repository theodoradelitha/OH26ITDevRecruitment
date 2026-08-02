"use client";

import {
  HeroSection,
  AboutSection,
  ArchiveSection,
  FAQSection,
  ContactSection,
} from "./sections";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <div className="via-secondary-80 to-primary-70 flex w-full flex-col bg-gradient-to-b from-[#040F27] via-50%">
        <HeroSection />
        <AboutSection />
      </div>
      <div className="from-primary-70 via-secondary-30 to-secondary-20 relative flex w-full flex-col overflow-hidden bg-gradient-to-b from-60% via-80%">
        <ArchiveSection />

        {/* Transitional Crystals */}
        <div className="pointer-events-none relative z-20 w-full">
          <img
            src="/design-system/crystal-left.svg"
            alt=""
            className="absolute -top-45 -left-4 h-auto w-20 -translate-y-1/2 object-contain drop-shadow-xl md:-top-15 md:left-0 md:w-45"
          />
          <img
            src="/design-system/crystal-right.svg"
            alt=""
            className="absolute -top-45 right-0 h-auto w-15 -translate-y-1/2 object-contain drop-shadow-xl md:-top-15 md:w-37"
          />
        </div>

        <FAQSection />
        <ContactSection />
      </div>
    </main>
  );
}
