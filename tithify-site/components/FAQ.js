"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

import { FAQS } from "@/lib/faqs";
import AdSlot from "@/components/AdSlot";
import { ADS_CONFIG } from "@/lib/adsConfig";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="faq" className="relative bg-white pt-16 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10 md:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-[0.18em] uppercase text-sapphire-600">
            <HelpCircle className="w-4 h-4 text-crimson" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 md:mt-4 font-display text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Everything you need to know.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Common questions about Tithify, Bikram Sambat calendar features, Windows taskbar integration, and performance.
          </p>
        </motion.div>

        {/* 3-Column FAQ Layout with Left & Right Skyscraper Ads */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-6 xl:gap-8">
          {/* Left Skyscraper Ad (Desktop) */}
          <aside className="hidden lg:block w-[160px] xl:w-[180px] 2xl:w-[200px] shrink-0 sticky top-28 self-start">
            {isDesktop === true && (
              <AdSlot
                slotId={ADS_CONFIG.slots.faqLeft}
                format="auto"
                positionName="Left Skyscraper"
                className="w-full min-h-[600px]"
              />
            )}
          </aside>

          {/* Central FAQ Accordion */}
          <div className="flex-1 w-full max-w-3xl space-y-4">
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between p-6 text-left font-display font-semibold text-slate-900 text-lg md:text-xl gap-4"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-crimson" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed text-base border-t border-slate-200/40 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Mobile / Tablet Responsive Banner Ad (visible only below lg breakpoint) */}
            {isDesktop === false && (
              <div className="pt-4">
                <AdSlot
                  slotId={ADS_CONFIG.slots.faqMobile}
                  format="auto"
                  positionName="In-Feed Banner"
                  className="w-full min-h-[100px]"
                />
              </div>
            )}
          </div>

          {/* Right Skyscraper Ad (Desktop) */}
          <aside className="hidden lg:block w-[160px] xl:w-[180px] 2xl:w-[200px] shrink-0 sticky top-28 self-start">
            {isDesktop === true && (
              <AdSlot
                slotId={ADS_CONFIG.slots.faqRight}
                format="auto"
                positionName="Right Skyscraper"
                className="w-full min-h-[600px]"
              />
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
