import React from "react";
import Image from "next/image";

type ArchiveItem = {
  id: number;
  title: string;
  imageSrc: string;
  mobileImageSrc?: string;
  mobilePositionClass: string;
  positionClass: string;
  sizeClass: string;
};

// 1. Tambahin sizeClass di masing-masing data
const ARCHIVE_DATA: ArchiveItem[] = [
  {
    id: 1,
    title: "Welcoming Ambassador",
    imageSrc: "/design-system/archive-welcoming.svg",
    mobilePositionClass: "-top-[6%] -left-[3%] rotate-2 z-10",
    positionClass: "md:top-[10%] md:left-[2%] md:rotate-2 md:z-40",
    sizeClass: "w-[240px] h-[220px] md:w-[420px] md:h-[320px]",
  },
  {
    id: 2,
    title: "Farewell Party",
    imageSrc: "/design-system/archive-farewell.svg",
    mobileImageSrc: "/design-system/archive-farewell-mobile.svg",
    mobilePositionClass: "top-[21%] -left-[6%] rotate-0 z-20",
    positionClass: "md:-top-[2%] md:left-[35%] md:rotate-3 md:z-30",
    sizeClass: "w-[210px] h-[300px] md:w-[340px] md:h-[460px]",
  },
  {
    id: 3,
    title: "Webinar with Alumni",
    imageSrc: "/design-system/archive-webinar.svg",
    mobileImageSrc: "/design-system/archive-webinar-mobile.svg",
    mobilePositionClass: "top-[10%] -right-[6%] rotate-0 z-30",
    positionClass: "md:top-[8%] md:right-[6%] md:rotate-5 md:z-20",
    sizeClass: "w-[260px] h-[200px] md:w-[380px] md:h-[300px]",
  },
  {
    id: 4,
    title: "RISTEK Class",
    imageSrc: "/design-system/archive-class.svg",
    mobilePositionClass: "bottom-[3%] left-[14%] -rotate-2 z-40",
    positionClass: "md:bottom-[14%] md:left-[12%] md:rotate-1 md:z-40",
    sizeClass: "w-[220px] h-[300px] md:w-[400px] md:h-[400px]",
  },
  {
    id: 5,
    title: "Mentoring 1-ON-1",
    imageSrc: "/design-system/archive-mentoring.svg",
    mobileImageSrc: "/design-system/archive-mentoring-mobile.svg",
    mobilePositionClass: "bottom-[24%] -right-[6%] -rotate-1 z-10",
    positionClass: "md:bottom-[13%] md:right-[18%] md:rotate-1 md:z-10",
    sizeClass: "w-[235px] h-[250px] md:w-[450px] md:h-[400px]",
  },
];

export const ArchiveSection = () => {
  return (
    <section
      id="archive"
      className="flex flex-col items-center justify-center p-8 pt-4 pb-16"
    >
      <div className="container mx-auto mt-0 w-full max-w-6xl">
        <h1 className="text-h5 md:text-h1 font-league-spartan mb-12 text-center font-bold text-white">
          Ambassador 2025&apos;s Archive
        </h1>

        <div className="relative mt-10 h-[600px] w-full md:h-[800px]">
          {ARCHIVE_DATA.map((item) => (
            <div
              key={item.id}
              // mobilePositionClass dipanggil di sini barengan sama posisi desktop
              className={`group absolute transition-all duration-300 hover:z-50 hover:scale-105 ${item.mobilePositionClass} ${item.positionClass}`}
            >
              <div className={`relative ${item.sizeClass}`}>
                {item.mobileImageSrc ? (
                  <>
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      className="hidden object-contain drop-shadow-xl md:block"
                    />
                    <Image
                      src={item.mobileImageSrc}
                      alt={item.title}
                      fill
                      className="block object-contain drop-shadow-xl md:hidden"
                    />
                  </>
                ) : (
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-contain drop-shadow-xl"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
