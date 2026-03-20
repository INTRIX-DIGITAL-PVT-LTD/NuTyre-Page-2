"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);

  const steps = [
    "Tell us what’s happened and where you are",
    "We’ll check if a repair is safe and legal",
    "If not, we’ll fit a new tyre on-site",
    "You’re back on the move, no garage visit needed",
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 bg-black text-white scroll-mt-20 overflow-hidden"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container mx-auto px-4 max-w-6xl relative">
        <h2 className="font-display text-3xl md:text-5xl font-black mb-20 text-center tracking-tight uppercase">
          How It Works <br />{" "}
          <span className="text-yellow-500">Simple and Stress-Free</span>
        </h2>

        <div className="relative flex flex-col md:flex-row gap-8 items-start">
          <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-white/10 z-0">
            <div
              className="h-full bg-yellow-500 transition-all duration-700 ease-in-out shadow-[0_0_20px_rgba(250,204,21,0.6)]"
              style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
            />
          </div>

          <div className="md:hidden absolute left-12 top-0 bottom-0 w-1 bg-white/10 z-0">
            <div
              className="w-full bg-yellow-500 transition-all duration-700 ease-in-out shadow-[0_0_20px_rgba(250,204,21,0.6)]"
              style={{ height: `${(activeIndex / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {steps.map((step, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative z-10 flex-1 w-full group cursor-pointer transition-all duration-500",
                activeIndex === idx
                  ? "scale-105"
                  : "scale-100 opacity-70 md:opacity-100",
              )}
            >
              <div
                className={cn(
                  "p-8 rounded-[2rem] border transition-all duration-500 h-full flex flex-col items-start md:items-center text-left md:text-center gap-6",
                  "backdrop-blur-xl bg-white/5",
                  activeIndex === idx
                    ? "border-yellow-500 shadow-[0_20px_50px_-20px_rgba(250,204,21,0.2)] bg-white/10"
                    : "border-white/10 hover:border-white/20 bg-transparent",
                )}
              >
                <div
                  className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-700",
                    activeIndex === idx
                      ? "bg-yellow-500 text-black rotate-12 shadow-[0_0_30px_rgba(250,204,21,0.4)] scale-110"
                      : "bg-white/10 text-gray-500 group-hover:text-gray-300",
                  )}
                >
                  {idx + 1}
                </div>

                <p
                  className={cn(
                    "text-xl font-black leading-snug transition-colors duration-500 uppercase tracking-tight",
                    activeIndex === idx ? "text-white" : "text-gray-500",
                  )}
                >
                  {step}
                </p>

                <div
                  className={cn(
                    "absolute inset-0 rounded-[2rem] bg-gradient-to-br from-yellow-500/5 to-transparent pointer-events-none transition-opacity duration-500",
                    activeIndex === idx ? "opacity-100" : "opacity-0",
                  )}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-20 text-2xl font-black text-yellow-500 italic animate-pulse uppercase tracking-tighter">
          Simple. Hassle-free. Done and dusted.
        </p>
      </div>
    </section>
  );
}
