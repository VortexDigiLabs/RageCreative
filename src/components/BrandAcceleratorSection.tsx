import React from "react";
import { BRAND_ACCELERATOR } from "@/lib/rageData";
import { Check, ArrowUpRight } from "lucide-react";

interface BrandAcceleratorSectionProps {
  onBookPackage: () => void;
}

export default function BrandAcceleratorSection({ onBookPackage }: BrandAcceleratorSectionProps) {
  return (
    <section
      id="brand-accelerator"
      className="py-14 md:py-20 bg-[#EDEAE4]/50 border-t border-[#E6E1D8] relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-5xl mx-auto mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#181818] leading-[1.08] tracking-[-0.02em] mb-4">
            {BRAND_ACCELERATOR.tagline}
          </h2>

          <p className="text-base sm:text-lg text-[#3A3836] font-light leading-relaxed max-w-[65ch] mx-auto mb-6">
            {BRAND_ACCELERATOR.intro}
          </p>

          {/* Pricing Summary Bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6 py-3 rounded-2xl bg-[#181818] border border-[#C8A46B]/30 shadow-lg text-sm tabular-nums">
            <span className="text-[#C8A46B] font-semibold">
              One week. One clear direction. One stronger brand.
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="text-white font-medium">
              Once-off investment of <span className="text-[#C8A46B] font-bold">R4,000</span>
            </span>
          </div>
        </div>

        {/* 11 Step Deliverables Grid */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-4 border-b border-[#D9D3C8]">
            <h3 className="font-serif text-2xl sm:text-4xl text-[#181818] font-normal">
              Everything Delivered in 1 Focused Week
            </h3>
            <span className="text-sm text-[#66635F] font-medium tabular-nums">
              11 core deliverables · 7-day turnaround
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {BRAND_ACCELERATOR.deliverables.map((item) => (
              <div
                key={item.step}
                className="bg-white hover:bg-[#181818] p-6 rounded-2xl border border-[#E6E1D8] hover:border-[#C8A46B]/60 transition-[background-color,border-color,box-shadow] duration-200 shadow-sm hover:shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block text-sm font-semibold text-[#8C6B37] group-hover:text-[#C8A46B] tabular-nums mb-3 transition-colors duration-200">
                    {item.step}
                  </span>
                  <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#181818] group-hover:text-white mb-2 leading-snug transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#66635F] group-hover:text-[#EAE6DF]/90 leading-relaxed font-light transition-colors duration-200">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unified Qualifier & Outcomes 2-Column Split (merged duplicate "Who Is It For?" boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Who Is It For? (Unified Qualifier Box) */}
          <div className="lg:col-span-6 bg-white border border-[#E6E1D8] p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B]/85 hover:shadow-[0_0_28px_rgba(200,164,107,0.32),0_0_0_1px_rgba(200,164,107,0.35)]">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#181818] font-normal leading-tight mb-3">
                Designed for Businesses Ready for Growth
              </h3>
              <p className="text-sm sm:text-base text-[#66635F] font-light leading-relaxed mb-6">
                Calibrated for founders and growing businesses that want immediate, high-leverage
                clarity without a months-long agency rebrand.
              </p>

              <ul className="space-y-3">
                {[...BRAND_ACCELERATOR.qualifiers, ...BRAND_ACCELERATOR.designedFor].map(
                  (qual, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#C8A46B]/15 text-[#8C6B37] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span className="text-sm text-[#3A3836] leading-snug font-light">
                        {qual}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="pt-5 mt-6 border-t border-[#F0ECE4] text-sm text-[#66635F] font-light">
              Built for founders, service practitioners, boutique studios, and ambitious scale-ups.
            </div>
          </div>

          {/* Outcomes Section (Flat editorial dividers inside card — no nested box cages) */}
          <div className="lg:col-span-6 bg-[#181818] text-white border border-white/10 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B]/90 hover:shadow-[0_0_28px_rgba(200,164,107,0.35),inset_0_0_12px_rgba(200,164,107,0.08)]">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight mb-3">
                What You Walk Away With
              </h3>
              <p className="text-sm sm:text-base text-[#D4CEBF] font-light leading-relaxed mb-6">
                In 7 days, eliminate the friction holding your business back and launch a cohesive,
                commanding market presence.
              </p>

              <div className="divide-y divide-white/10">
                {BRAND_ACCELERATOR.outcomes.map((out, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="text-sm font-semibold text-[#C8A46B] tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-medium text-white mb-0.5">
                        {out.title}
                      </h4>
                      <p className="text-sm text-[#EAE6DF]/80 font-light leading-snug">
                        {out.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-sm text-[#A8A296]">
              <span>Ready for immediate deployment</span>
              <span className="text-[#C8A46B] font-medium">100% asset ownership</span>
            </div>
          </div>
        </div>

        {/* Final CTA Box */}
        <div className="bg-[#181818] text-white border border-[#C8A46B]/40 rounded-3xl p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B] hover:shadow-[0_0_32px_rgba(200,164,107,0.4),inset_0_0_16px_rgba(200,164,107,0.1)]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C8A46B]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <p className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal text-white leading-tight italic">
              “{BRAND_ACCELERATOR.ctaBox.subtext}”
            </p>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                id="book-brand-accelerator-final-btn"
                onClick={onBookPackage}
                className="group inline-flex items-center gap-2.5 bg-[#C8A46B] hover:bg-[#D4B37D] text-[#181818] text-sm sm:text-base font-semibold px-8 py-4 rounded-full transition-[background-color,box-shadow] duration-200 shadow-lg hover:shadow-xl cursor-pointer"
              >
                <span>{BRAND_ACCELERATOR.ctaBox.buttonText}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>

            <div className="text-sm text-[#A8A296]">
              Direct booking with Gareth Ellis &amp; the Rage Creative team · Limited weekly slots
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
