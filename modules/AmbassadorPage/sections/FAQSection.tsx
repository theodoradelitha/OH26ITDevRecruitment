import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";

const FAQ_DATA = [
  {
    id: "item-1",
    question: "Apa aja benefit daftar Ambassador?",
    answer:
      "Sebagai Ambassador, kamu akan terlibat langsung dalam promosi OH Fasilkom, berkesempatan membangun relasi dengan teman-teman dari seluruh Indonesia, mendapatkan akses ke program eksklusif seperti webinar dan mentoring, serta memperluas wawasan seputar teknologi, bisnis digital, dan masa dengan industri IT.",
  },
  {
    id: "item-2",
    question: "Bagaimana jika aku memiliki kesibukan lain dan ingin mendaftar?",
    answer: "Jawaban baru di sini.",
  },
  {
    id: "item-3",
    question: "Berapa lama program Ambassador ini berjalan?",
    answer: "Jawaban baru di sini.",
  },
  {
    id: "item-4",
    question: "Harus bisa edit video ga kak??",
    answer: "Jawaban baru di sini.",
  },
  {
    id: "item-5",
    question: "Aku dari luar Jabodetabek, bisa ikut juga gak?",
    answer: "Jawaban baru di sini.",
  },
  {
    id: "item-6",
    question: "Apakah program ini berbayar?",
    answer: "Jawaban baru di sini.",
  },
  {
    id: "item-7",
    question: "Harus terkenal ya kak?",
    answer: "Jawaban baru di sini.",
  },
];

export const FAQSection = () => {
  return (
    <section
      id="faq"
      className="flex flex-col items-center justify-center px-4 py-16 md:px-8"
    >
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col items-center text-center text-white">
          <h1 className="font-league-spartan text-h4 md:text-h1 mb-3 font-bold md:mb-6">
            Need More Help?
          </h1>
          <p className="font-aileron text-body7 md:text-s4 font-bold">
            &quot;Temukan berbagai pertanyaan serta jawaban seputar ambassador
            di sini!&quot;
          </p>
        </div>
        {/* FAQ Content Wrapper */}
        <div className="mt-10 flex w-full flex-col items-center justify-between gap-10 md:mt-15 md:flex-row md:gap-8">
          <div className="w-full text-white md:ml-15 md:w-1/2">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_DATA.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger className="text-s7 font-nunito-sans text-left">
                    <span className="line-clamp-2 md:line-clamp-none md:whitespace-normal">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-b9 md:text-b8 font-ubuntu">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="hidden items-center justify-center md:flex md:w-1/2">
            <img
              src="/design-system/faq-confused-panda.svg"
              alt="Confused Panda"
              className="-mt-8 w-full max-w-[370px] object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
