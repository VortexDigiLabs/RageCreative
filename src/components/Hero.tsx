import React, { useState } from "react";
import { ArrowUpRight, Play, Pause, ArrowDown } from "lucide-react";
import MeechCarousel3D, { CarouselItem } from "./MeechCarousel3D";
import BokehEffect from "./BokehEffect";

interface HeroProps {
  onStartProject: () => void;
  onBookCall: () => void;
  onViewWork: () => void;
  onBecomeCollaborator: () => void;
}

export default function Hero({
  onStartProject,
  onBookCall,
}: HeroProps) {
  const [is3DActive, setIs3DActive] = useState<boolean>(true);
  const [, setSelectedProject] = useState<CarouselItem | null>(null);

  const handleScrollDown = () => {
    setIs3DActive(false);
    const target = document.getElementById("studio-showcase") || document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggle3DMode = () => {
    setIs3DActive((prev) => !prev);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] md:min-h-screen flex flex-col justify-between overflow-hidden bg-[#141414] text-[#F8F7F5]"
    >
      {/* 1. 3D Cylinder Carousel Canvas */}
      <div className="absolute inset-0 z-0">
        <MeechCarousel3D
          isActive={is3DActive}
          onToggleActive={toggle3DMode}
          onSelectProject={(item) => setSelectedProject(item)}
        />

        {/* Optical Bokeh Effect */}
        <BokehEffect opacity={0.3} />

        {/* Cinematic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/80 via-transparent to-[#141414]/90 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#141414]/30 to-[#141414]/90 pointer-events-none" />
      </div>

      {/* 2. Top 3D Controller Bar (Kept per client request, refined typography & motion) */}
      <div className="relative z-30 pt-22 sm:pt-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1A1A1A]/85 backdrop-blur-xl border border-white/15 px-4 sm:px-6 py-2.5 rounded-full shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#C8A46B]" />
            <span className="text-[13px] text-[#E6E1D8] font-medium">
              Rage Creative · 3D Visual Stream
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="hero-start-stop-btn"
              type="button"
              onClick={toggle3DMode}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-200 cursor-pointer ${
                is3DActive
                  ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40"
                  : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40"
              }`}
              title={
                is3DActive
                  ? "Stop 3D Gallery to scroll further down the website"
                  : "Start 3D Gallery interactive orbit"
              }
              aria-label="Start or Stop 3D Interactive View"
            >
              {is3DActive ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Stop 3D View (Scroll Site)</span>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Start 3D View</span>
                  <Play className="w-3.5 h-3.5 fill-current" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleScrollDown}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[13px] font-medium border border-white/15 transition-colors duration-200 cursor-pointer"
              title="Scroll down to explore the rest of the website"
            >
              <span className="hidden sm:inline">Scroll Down</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Hero Foreground Editorial Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 w-full py-8 sm:py-12 my-auto">
        <div className="max-w-4xl">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-normal leading-[1.02] tracking-[-0.03em] text-white drop-shadow-2xl mb-5 sm:mb-6">
            Build a Brand <br />
            <span className="italic font-light text-[#E8D8C3]">People Remember.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-stone-200 font-light leading-relaxed max-w-2xl mb-7 sm:mb-8 drop-shadow-md">
            Rage Creative combines strategy, craft, and intelligent technology to build brands,
            content, and digital experiences that help ambitious businesses grow.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              id="hero-start-project-btn"
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#C8A46B] hover:bg-[#d8b57d] text-[#141414] text-sm font-semibold px-6 sm:px-7 py-3.5 rounded-full transition-[background-color,transform,box-shadow] duration-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] cursor-pointer min-h-[46px]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </button>

            <button
              id="hero-book-call-btn"
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white bg-black/40 hover:bg-black/70 text-white text-sm font-medium px-6 py-3.5 rounded-full backdrop-blur-md transition-[background-color,border-color] duration-200 cursor-pointer min-h-[46px] shadow-lg"
            >
              <span>Book a Discovery Call</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Bottom Stat Strip (Kept per client request, tabular-nums & crisp >=13px legibility) */}
      <div className="relative z-20 border-t border-white/10 bg-[#141414]/85 backdrop-blur-md px-5 sm:px-8 md:px-12 py-3.5 sm:py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[13px] text-stone-300">
          <div className="flex items-center gap-6 sm:gap-8 tabular-nums">
            <div>
              <span className="text-white font-semibold text-sm block">100%</span>
              <span className="text-[13px] text-stone-400">Bespoke craft</span>
            </div>
            <div className="h-7 w-px bg-white/15" />
            <div>
              <span className="text-white font-semibold text-sm block">R4,000</span>
              <span className="text-[13px] text-stone-400">Brand Accelerator</span>
            </div>
            <div className="h-7 w-px bg-white/15" />
            <div>
              <span className="text-white font-semibold text-sm block">Global</span>
              <span className="text-[13px] text-stone-400">Studio standard</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[13px] text-stone-400">
              {is3DActive
                ? "3D orbit active · Press Stop above to scroll"
                : "3D paused · Page scroll enabled"}
            </span>
            <button
              type="button"
              onClick={handleScrollDown}
              className="inline-flex items-center gap-1.5 text-[#C8A46B] hover:text-[#d8b57d] font-medium cursor-pointer transition-colors duration-200"
            >
              <span>About Rage Creative</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
