"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      q: "1. What is included in your emergency tyre repair service?",
      a: "Our emergency tyre repair service includes on-site puncture assessment, safe and legal tyre repairs (where possible), and full tyre replacement if needed. Our mobile technicians come to your location fully equipped, so there’s no need to visit a garage.",
    },
    {
      q: "2. How quickly can you reach me?",
      a: "In most cases, we offer same-day emergency tyre repair depending on your location and availability. Once you book, we’ll confirm the earliest possible arrival time and keep you updated.",
    },
    {
      q: "3. Do you offer roadside emergency tyre repair?",
      a: "Yes. Whether you're stranded at home, work, or on the roadside, our mobile tyre specialists can come directly to you. Just provide your location details when booking.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-white border-y border-gray-100 scroll-mt-20"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-3xl md:text-5xl font-black text-black mb-12 uppercase tracking-tight">
          Frequently Asked <span className="text-yellow-500">Questions</span>
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={cn(
                "bg-white rounded-2xl transition-all duration-300 border-2",
                openIndex === idx
                  ? "border-yellow-500 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  : "border-black shadow-sm hover:shadow-md",
              )}
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-inset"
                aria-expanded={openIndex === idx}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-question-${idx}`}
              >
                <span
                  className={cn(
                    "text-xl font-black pr-8 transition-colors uppercase tracking-tight",
                    openIndex === idx
                      ? "text-black"
                      : "text-gray-900 group-hover:text-yellow-600",
                  )}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  className={cn(
                    "w-6 h-6 text-black transition-transform duration-300 shrink-0",
                    openIndex === idx && "rotate-180",
                  )}
                />
              </button>

              <div
                id={`faq-answer-${idx}`}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                className={cn(
                  "grid transition-all duration-300 ease-in-out px-6 md:px-8",
                  openIndex === idx
                    ? "grid-rows-[1fr] opacity-100 pb-8"
                    : "grid-rows-[0fr] opacity-0 pb-0",
                )}
              >
                <div className="overflow-hidden text-gray-700 leading-relaxed text-lg font-medium">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
