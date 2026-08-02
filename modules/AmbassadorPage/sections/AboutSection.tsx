import React from "react";

const STATS_DATA = [
  {
    value: "200+",
    label: "Pendaftar dari seluruh Indonesia",
  },
  {
    value: "250+",
    label: (
      <>
        Pengguna <br className="block md:hidden" /> Referral Code
      </>
    ),
  },
];

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="from-secondary-80 to-primary-70 relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b p-4 py-16 md:p-8 md:py-32"
    >
      <img
        src="/design-system/about-fog-mobile.svg"
        alt="Fog Background"
        className="pointer-events-none absolute top-0 left-0 z-0 block h-full w-[150%] object-cover opacity-80 md:hidden"
      />

      <div className="relative z-10 container mx-auto mt-10">
        <h1 className="text-h5 md:text-h1 font-league-spartan mb-8 text-center font-bold text-white md:mb-12">
          Apa itu Ambassador <br /> Open House Fasilkom UI?
        </h1>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-8 md:flex-row md:gap-12">
          {/* Projector Section */}
          <div className="relative flex w-full items-center justify-center md:ml-12 md:w-3/5">
            <img
              src="/design-system/about-sparkle.svg"
              alt="Sparkle Decoration"
              className="pointer-events-none absolute top-1/2 -left-[73%] -z-10 hidden h-[115%] w-auto -translate-y-1/2 md:block"
            />

            <img
              src="/design-system/about-projector.svg"
              alt="Desktop Projector Screen"
              className="relative z-10 hidden h-auto w-full object-contain md:block"
            />

            <img
              src="/design-system/about-projector-mobile.svg"
              alt="Mobile Projector Screen"
              className="relative z-10 block h-auto w-full object-contain md:hidden"
            />

            <div className="absolute top-[10%] left-1/2 z-20 flex w-[83%] -translate-x-1/2 flex-col items-center justify-start text-center md:top-[13%] md:w-max">
              <p className="text-primary-90 font-aileron text-b8 md:text-b6 leading-tight">
                <strong className="text-primary-90">Program Ambassador</strong>{" "}
                Open House Fasilkom UI 2026 mengajak{" "}
                <br className="hidden md:block" />
                anak-anak SMA/K sederajat dan influencer untuk meningkatkan{" "}
                <br className="hidden md:block" />
                <strong className="text-primary-90">
                  brand awareness Fasilkom UI.
                </strong>{" "}
                Ambassador bertugas membuat <br className="hidden md:block" />
                konten digital untuk menyebarkan informasi mengenai Open{" "}
                <br className="hidden md:block" />
                House Fasilkom UI dan Fasilkom UI.
              </p>

              <div className="mt-4 grid w-full grid-cols-2 gap-2 md:mt-6 md:w-[105%] md:gap-1">
                {STATS_DATA.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex min-h-[120px] flex-col justify-center bg-[url('/design-system/about-diamond-mobile.svg')] bg-[length:100%_100%] bg-center bg-no-repeat px-4 py-4 text-left md:min-h-[160px] md:bg-[url('/design-system/about-diamond.svg')] md:px-8 md:py-8"
                  >
                    <div className="-translate-y-1 md:-translate-y-2">
                      <h2 className="font-league-spartan text-h6 md:text-h2 from-tertiary-40 to-tertiary-10 mb-1 bg-gradient-to-br bg-clip-text leading-none font-bold text-transparent">
                        {stat.value}
                      </h2>
                      <p className="font-aileron text-b9 md:text-b8 leading-tight whitespace-normal text-white md:whitespace-nowrap">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mascot Section */}
          <div className="-ml-10 hidden w-1/3 flex-col items-center justify-center md:flex">
            <img
              src="/design-system/about-panda.svg"
              alt="Panda Mascot"
              className="h-auto w-full max-w-xs object-contain drop-shadow-xl transition-transform duration-300 hover:-translate-y-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
