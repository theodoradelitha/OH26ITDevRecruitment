import React from "react";
import Countdown from "~/components/elements/Countdown";
import { Button } from "~/components/ui/button";
import { User, Search, Book } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#040F27] to-secondary-80 p-8 pb-45 md:pb-8"
    >
      <img
        src="/design-system/hero-pillars.svg"
        alt=""
        className="absolute top-3/7 -left-43 hidden -translate-y-1/2 md:block"
      />
      <img
        src="/design-system/hero-pillars.svg"
        alt=""
        className="absolute top-3/7 -right-43 hidden -translate-y-1/2 scale-x-[-1] md:block"
      />
      <img
        src="/design-system/hero-pillars-mobile.svg"
        alt=""
        className="absolute top-[50%] -left-27 block -translate-y-1/2 md:hidden"
      />
      <img
        src="/design-system/hero-pillars-mobile.svg"
        alt=""
        className="absolute top-[50%] -right-27 block -translate-y-1/2 scale-x-[-1] md:hidden"
      />

      <div className="relative z-10 container mx-auto mt-15 flex flex-col items-center justify-center gap-5 px-4 md:mt-40 md:px-0">
        <h1 className="flex flex-col items-center text-center">
          <span className="font-league-spartan text-h4 md:text-h1 font-bold text-white">
            Open Recruitment Ambassador
          </span>
          <span className="font-league-spartan sm:text-s5 md:text-h1 text-[22px] font-bold whitespace-nowrap text-white md:-mt-2">
            Open House Fasilkom UI 2026
          </span>
        </h1>
        <p className="font-aileron text-b5 hidden text-center text-white md:block">
          Ambassador Open House Fasilkom UI adalah ikon OH Fasilkom UI yang{" "}
          <br />
          bertugas untuk mempromosikan acara OH Fasilkom UI dan Fakultas <br />
          Ilmu Komputer Universitas Indonesia kepada masyarakat.
        </p>
        <div className="mt-3 scale-[1.2] md:-mt-20 md:scale-75">
          <Countdown
            targetDate={new Date("22 August 2026 23:59:59")}
            classNameType="text-white"
            ringImage="/design-system/hero-countdown-ring.svg"
          />
        </div>

        <div className="mt-10 flex w-full flex-col items-center">
          <div className="flex w-full max-w-sm flex-col gap-4 px-6 md:px-0">
            <p className="font-aileron text-b9 md:text-b6 text-center whitespace-nowrap text-white">
              Pendaftaran dibuka pada 22 Agustus 2026
            </p>

            <Button
              variant="tertiary"
              className="flex h-12 w-full items-center justify-center"
              aria-label="User Profile"
            >
              <User className="h-5 w-5" />
            </Button>

            <div className="flex w-full gap-4">
              <Button
                variant="ghost"
                className="flex h-12 min-w-0 flex-1 items-center justify-center max-md:min-w-0"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                className="flex h-12 min-w-0 flex-1 items-center justify-center max-md:min-w-0"
                aria-label="Documentation"
              >
                <Book className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
