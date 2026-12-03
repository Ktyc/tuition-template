
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { site } from "@/lib/site";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F7F5F0] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2">

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
            05 — Frequently Asked Questions
          </p>

          <h2 className="max-w-lg text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
            Everything you need to know.
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#697386]">
            Have questions about our programmes, teaching approach or
            enrolment? We've answered some of the most common questions below.
          </p>

          <div className="mt-9 rounded-2xl border border-[#E5DED0] bg-white p-6">
            <p className="font-semibold text-[#17283F]">
              Still have questions?
            </p>

            <p className="mt-2 text-sm leading-6 text-[#697386]">
              Get in touch with our team and we'll be happy to help.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {site.faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-[#E5DED0] bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-6 p-6 text-left"
                >
                  <span className="font-semibold text-[#17283F]">
                    {faq.q}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#B99A5B] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6">
                    <p className="border-t border-[#EEEAE2] pt-5 text-sm leading-7 text-[#697386]">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
