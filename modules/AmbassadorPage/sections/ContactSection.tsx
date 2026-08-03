import React from "react";
import { Button } from "~/components/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

const CONTACT_DATA = [
  {
    id: "cp-1",
    label: "Contact Person",
    url: "#", // TODO: Add WhatsApp or LINE URL here
  },
  {
    id: "cp-2",
    label: "Contact Person",
    url: "#", // TODO: Add WhatsApp or LINE URL here
  },
];

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center px-4 py-16 md:px-8"
    >
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col items-center text-center text-white">
          <h1 className="font-league-spartan text-primary-80 text-h4 md:text-h1 mb-3 font-bold md:mb-6 md:text-white">
            Butuh bantuan atau punya pertanyaan lain?
          </h1>
          <p className="font-aileron text-s7 text-primary-80 md:text-s4 mb-8 font-bold md:mb-12 md:text-white">
            Kamu dapat hubungi kontak dibawah ini untuk informasi lebih lanjut
            ya!
          </p>
          <img
            src="/design-system/contact-panda.svg"
            alt="Contact Panda"
            className="mt-5 w-[400px] object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105 md:mt-10 md:w-[600px]"
          />
        </div>

        <div className="mt-8 flex flex-row flex-wrap items-center justify-center gap-3 md:mt-12 md:gap-4">
          {CONTACT_DATA.map((contact) => (
            <Button
              key={contact.id}
              variant="primary"
              className="text-s9 md:text-s7 w-fit !min-w-0 px-3 md:px-6"
              asChild
            >
              <Link href={contact.url}>
                <MessageCircle className="!h-4 !w-4 md:!h-5 md:!w-5" />
                {contact.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};
