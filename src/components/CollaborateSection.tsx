import React from "react";
import { COLLABORATIVE_ECOSYSTEM } from "@/lib/rageData";
import { ArrowUpRight, Users2, DollarSign, Globe2, Briefcase } from "lucide-react";

interface CollaborateSectionProps {
  onOpenCollaborator: () => void;
}

export default function CollaborateSection({ onOpenCollaborator }: CollaborateSectionProps) {
  const benefitIcons = [
    <Briefcase key="1" className="w-5 h-5 text-[#C8A46B]" />,
    <Globe2 key="2" className="w-5 h-5 text-[#C8A46B]" />,
    <Users2 key="3" className="w-5 h-5 text-[#C8A46B]" />,
    <DollarSign key="4" className="w-5 h-5 text-[#C8A46B]" />,
  ];

  return (
    <section id="collaborate" className="py-14 md:py-20 bg-[#181818] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#C8A46B]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Header */}
        <div className="mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.08] tracking-[-0.02em] mb-4">
            Great Brands{" "}
            <span className="italic font-light text-[#C8A46B]">Aren't Built Alone.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#EDEAE4]/85 font-light leading-relaxed max-w-[65ch]">
            {COLLABORATIVE_ECOSYSTEM.subheading}
          </p>
        </div>

        {/* Why Collaborate Benefits 4-grid (warm cream hover-flip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {COLLABORATIVE_ECOSYSTEM.whyCollaborate.map((item, i) => (
            <div
              key={i}
              className="group bg-[#222222] hover:bg-[#F8F7F5] border border-white/10 hover:border-[#C8A46B]/60 p-5 sm:p-6 rounded-2xl flex flex-col justify-between transition-[background-color,border-color,box-shadow] duration-200 shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-[#EDEAE4] flex items-center justify-center mb-4 transition-colors duration-200">
                  {benefitIcons[i]}
                </div>
                <h3 className="font-serif text-2xl font-normal text-white group-hover:text-[#181818] mb-2.5 transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8A296] group-hover:text-[#66635F] leading-relaxed font-light transition-colors duration-200">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Revenue & Participation Model */}
        <div className="bg-[#242424] border border-[#C8A46B]/40 rounded-2xl p-6 sm:p-8 mb-10 transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B] hover:shadow-[0_0_28px_rgba(200,164,107,0.35),inset_0_0_12px_rgba(200,164,107,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight mb-3">
                {COLLABORATIVE_ECOSYSTEM.revenueModel.title}
              </h3>
              <p className="text-sm text-[#D4CEBF] font-light leading-relaxed">
                We believe exceptional creators deserve complete transparency.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#EDEAE4]/90 font-light leading-relaxed">
              <p>{COLLABORATIVE_ECOSYSTEM.revenueModel.description}</p>
              <p className="pt-3 border-t border-white/10 text-sm text-[#C8A46B] font-normal">
                {COLLABORATIVE_ECOSYSTEM.rolesWanted.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        {/* CTA to Apply */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#C8A46B]/20 via-[#262626] to-[#262626] border border-[#C8A46B]/30 transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B] hover:shadow-[0_0_28px_rgba(200,164,107,0.35),inset_0_0_12px_rgba(200,164,107,0.08)]">
          <div>
            <h4 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-1.5">
              Ready to create work that commands attention?
            </h4>
            <p className="text-sm text-[#D4CEBF] font-light">
              Join our network of photographers, developers, stylists, and AI specialists.
            </p>
          </div>

          <button
            id="collaborate-apply-btn"
            onClick={onOpenCollaborator}
            className="inline-flex items-center gap-2 bg-[#C8A46B] hover:bg-[#B89358] text-[#181818] font-semibold text-sm px-7 py-3.5 rounded-full transition-colors duration-200 shadow-md cursor-pointer whitespace-nowrap"
          >
            <span>Become a Collaborator</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
