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
      <HeroSection />
      <AboutSection />
      <ArchiveSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
