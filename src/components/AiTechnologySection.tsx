import React from "react";
import { BrainCircuit, UserCheck, Zap, ShieldCheck, ArrowDownRight } from "lucide-react";

export default function AiTechnologySection() {
  const comparisons = [
    {
      aspect: "Concept Ideation",
      traditional: "Weeks of static moodboards & limited reference images.",
      rage: "Generative set prototyping within hours, exploring 50+ divergent directions rapidly.",
    },
    {
      aspect: "Production Agility",
      traditional: "Rigid shoot plans unable to pivot without budget overruns.",
      rage: "Hybrid studio workflows combining physical cameras with synth backdrops and generative enhancements.",
    },
    {
      aspect: "Commercial Velocity",
      traditional: "Months to launch a campaign with sluggish feedback loops.",
      rage: "Rapid creative testing across formats, yielding data-backed visual iterations in days.",
    },
    {
      aspect: "Human Taste & Direction",
      traditional: "Overhead-heavy bureaucratic agency layers.",
      rage: "Direct collaboration with senior art directors and master craftspeople directing every AI model.",
    },
  ];

  const handleScrollToPortfolio = () => {
    const targetEl =
      document.getElementById("portfolio") ||
      document.getElementById("brand-accelerator");
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="ai-studio" className="py-10 md:py-12 bg-[#181818] text-[#F8F7F5] relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C8A46B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Full-Width Single-Line Section Header */}
        <div className="mb-6 md:mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.08] tracking-tight">
            Human Creativity.{" "}
            <span className="italic font-light text-[#C8A46B]">Intelligent Technology.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Philosophy */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-base sm:text-lg text-[#EDEAE4] font-light leading-relaxed max-w-[60ch]">
              We don't use technology to replace creativity. We use it to empower exceptional creatives.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#D4CEBF] leading-relaxed font-light max-w-[60ch]">
              <p>
                By combining human insight with AI-enhanced workflows, we move faster, think bigger,
                and deliver finely crafted work that drives commercial results.
              </p>
              <p className="font-serif text-xl sm:text-2xl text-white italic pt-2">
                “Technology is simply the tool. People are the difference.”
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-[#D4CEBF]">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-[#C8A46B]" />
                <span>GenAI workflows</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#C8A46B]" />
                <span>Senior art direction</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8A46B]" />
                <span>Commercial safety</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Comparison Matrix (flat dividers, no nested box cages) */}
          <div className="lg:col-span-7 bg-[#222222] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl transition-[border-color,box-shadow] duration-200 hover:border-[#C8A46B]/90 hover:shadow-[0_0_28px_rgba(200,164,107,0.35),inset_0_0_12px_rgba(200,164,107,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-2">
              <span className="text-sm font-medium text-[#D4CEBF]">
                Methodology comparison
              </span>
              <span className="text-sm text-[#C8A46B] font-medium">
                Traditional Agency vs. Rage Ecosystem
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {comparisons.map((item, idx) => (
                <div key={idx} className="py-5 first:pt-4 last:pb-4">
                  <div className="text-sm font-semibold text-[#C8A46B] mb-2.5">
                    {item.aspect}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
                    <div>
                      <div className="flex items-center gap-1.5 h-5 text-xs font-medium text-[#8E8B85] mb-1.5">
                        <span>Traditional approach</span>
                      </div>
                      <p className="text-sm font-normal leading-relaxed text-[#B8B2A6]">
                        {item.traditional}
                      </p>
                    </div>
                    <div className="md:border-l md:border-[#C8A46B]/25 md:pl-6">
                      <div className="flex items-center gap-1.5 h-5 text-xs font-medium text-[#C8A46B] mb-1.5">
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                        <span>The Rage advantage</span>
                      </div>
                      <p className="text-sm font-normal leading-relaxed text-white">
                        {item.rage}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 mt-2 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-sm text-[#EDEAE4] font-light">
                Want to see AI-empowered campaign concepts in action for your brand?
              </span>
              <button
                type="button"
                id="explore-studio-concepts-btn"
                onClick={handleScrollToPortfolio}
                className="inline-flex items-center gap-1.5 text-[#C8A46B] hover:text-white font-medium underline underline-offset-4 cursor-pointer text-sm transition-colors duration-200 shrink-0"
              >
                <span>Explore Studio Concepts</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
