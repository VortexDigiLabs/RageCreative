import React from "react";
import { TESTIMONIALS } from "@/lib/rageData";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="py-10 md:py-12 bg-[#EDEAE4]/40 border-t border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-6 md:mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.05rem] xl:text-[2.45rem] font-normal text-[#181818] leading-[1.1] tracking-tight">
            Endorsements from founders, directors, and collaborative partners.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E6E1D8] flex flex-col justify-between shadow-sm"
            >
              <div>
                <Quote className="w-6 h-6 text-[#C8A46B] mb-5 opacity-60" />
                <p className="font-serif text-lg sm:text-xl text-[#2B2927] leading-relaxed italic mb-6 font-light">
                  “{t.quote}”
                </p>
              </div>

              <div className="border-t border-[#F0ECE4] pt-4">
                <span className="block font-medium text-sm text-[#181818]">{t.author}</span>
                <span className="block text-sm text-[#66635F] font-light">
                  {t.role}, {t.company}
                </span>
                <span className="block text-xs text-[#8C6B37] mt-0.5">{t.project}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
