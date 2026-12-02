import React, { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, Instagram, Facebook } from "lucide-react";
import { RAGE_BRAND } from "@/lib/rageData";

// ─── FEATURE FLAGS (keep in sync with App.tsx) ───────────────────────────────
const SHOW_PORTFOLIO = false;
// ─────────────────────────────────────────────────────────────────────────────

interface NavigationProps {
  activeSection?: string;
  onNavigate?: (sectionId: string) => void;
  onOpenBooking?: () => void;
  onStartProject?: () => void;
  onOpenCollaborator: () => void;
}

export default function Navigation({
  activeSection = "hero",
  onNavigate,
  onOpenBooking,
  onStartProject,
  onOpenCollaborator,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    ...(SHOW_PORTFOLIO ? [{ id: "portfolio", label: "Portfolio" }] : []),
    { id: "brand-accelerator", label: "Accelerate Your Brand" },
    { id: "collaborate", label: "Collaborate" },
    { id: "contact", label: "Contact" },
  ];

  const handleLinkClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  const handleBookingTrigger = () => {
    if (onStartProject) onStartProject();
    else if (onOpenBooking) onOpenBooking();
  };

  // Solid light surface once scrolled or when mobile drawer is open
  const isLightSurface = isScrolled || mobileMenuOpen;

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-200 ${
        isLightSurface
          ? "bg-[#F8F7F5]/95 backdrop-blur-md border-b border-[#E6E1D8] shadow-[0_4px_24px_-10px_rgba(0,0,0,0.06)] py-3"
          : "bg-transparent border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo — switches cleanly between white (over dark hero) and dark (scrolled) */}
        <button
          id="nav-logo-btn"
          onClick={() => handleLinkClick("hero")}
          className="group flex items-center cursor-pointer text-left focus:outline-none shrink-0"
          aria-label="Rage Creative Home"
        >
          <img
            src={
              isLightSurface
                ? "/Rage Creative Logo landscape.png"
                : "/Rage Creative Logo landscape white.png"
            }
            alt="Rage Creative"
            className="h-9 md:h-10 w-auto object-contain max-h-[42px]"
          />
        </button>

        {/* Desktop Navigation Links — single-line down to lg (1024px) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`text-[13px] transition-colors duration-200 cursor-pointer relative py-1 whitespace-nowrap ${
                  isLightSurface
                    ? isActive
                      ? "text-[#181818] font-semibold"
                      : "text-[#66635F] hover:text-[#181818] font-medium"
                    : isActive
                    ? "text-white font-semibold"
                    : "text-stone-300 hover:text-white font-medium"
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#C8A46B] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Right: Socials & Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className={`flex items-center gap-1 pr-2.5 border-r ${
              isLightSurface ? "border-[#E6E1D8]" : "border-white/15"
            }`}
          >
            <a
              href={RAGE_BRAND.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-colors duration-200 ${
                isLightSurface
                  ? "text-[#66635F] hover:text-[#181818] hover:bg-[#EDEAE4]"
                  : "text-stone-300 hover:text-white hover:bg-white/10"
              }`}
              aria-label="Rage Creative on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={RAGE_BRAND.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-colors duration-200 ${
                isLightSurface
                  ? "text-[#66635F] hover:text-[#181818] hover:bg-[#EDEAE4]"
                  : "text-stone-300 hover:text-white hover:bg-white/10"
              }`}
              aria-label="Rage Creative on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>

          <button
            id="nav-start-project-btn"
            onClick={handleBookingTrigger}
            className={`group inline-flex items-center gap-2 text-[13px] font-semibold px-5 py-2.5 rounded-full transition-[background-color,color,box-shadow] duration-200 cursor-pointer whitespace-nowrap ${
              isLightSurface
                ? "bg-[#181818] hover:bg-[#282828] text-white shadow-sm"
                : "bg-[#C8A46B] hover:bg-[#d8b57d] text-[#141414] shadow-md"
            }`}
          >
            <span>Start Your Project</span>
            <ArrowUpRight
              className={`w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 ${
                isLightSurface ? "text-[#C8A46B]" : "text-[#141414]"
              }`}
            />
          </button>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="lg:hidden flex items-center gap-1 sm:gap-2">
          <a
            href={RAGE_BRAND.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-full transition-colors duration-200 ${
              isLightSurface
                ? "text-[#66635F] hover:text-[#181818] hover:bg-[#EDEAE4]"
                : "text-stone-300 hover:text-white hover:bg-white/10"
            }`}
            aria-label="Rage Creative on Facebook"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href={RAGE_BRAND.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-full transition-colors duration-200 ${
              isLightSurface
                ? "text-[#66635F] hover:text-[#181818] hover:bg-[#EDEAE4]"
                : "text-stone-300 hover:text-white hover:bg-white/10"
            }`}
            aria-label="Rage Creative on Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <button
            id="nav-mobile-book-btn"
            onClick={handleBookingTrigger}
            className={`text-[13px] font-semibold px-3.5 py-1.5 rounded-full cursor-pointer transition-colors duration-200 ${
              isLightSurface
                ? "bg-[#181818] text-white hover:bg-[#282828]"
                : "bg-[#C8A46B] text-[#141414] hover:bg-[#d8b57d]"
            }`}
          >
            Start
          </button>
          <button
            id="nav-mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg transition-colors duration-200 cursor-pointer ${
              isLightSurface
                ? "text-[#181818] hover:bg-[#EDEAE4]"
                : "text-white hover:bg-white/10"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden fixed inset-x-0 top-full bg-[#F8F7F5] border-b border-[#E6E1D8] px-5 sm:px-8 py-6 shadow-2xl max-h-[85vh] overflow-y-auto z-50"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`flex items-center justify-between text-left text-[15px] py-2.5 px-3 rounded-lg transition-colors duration-200 cursor-pointer ${
                  activeSection === link.id
                    ? "bg-[#EDEAE4] text-[#181818] font-semibold"
                    : "text-[#4A4743] hover:bg-[#F2EFE9]"
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-[#E6E1D8] flex flex-col gap-2.5">
              <button
                id="mobile-start-project-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleBookingTrigger();
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#181818] text-white text-sm font-medium py-3 rounded-xl cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A46B]" />
              </button>
              <button
                id="mobile-collab-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCollaborator();
                }}
                className="w-full flex items-center justify-center gap-2 border border-[#E6E1D8] bg-white text-[#181818] text-sm font-medium py-2.5 rounded-xl cursor-pointer"
              >
                Become a Collaborator
              </button>
            </div>

            <div className="pt-4 mt-2 border-t border-[#E6E1D8]/60 text-[13px] text-[#66635F] flex items-center justify-between">
              <div className="flex items-center gap-4 text-[#181818]">
                <a
                  href={RAGE_BRAND.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#C8A46B]"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#C8A46B]" />
                  <span>Facebook</span>
                </a>
                <a
                  href={RAGE_BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#C8A46B]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C8A46B]" />
                  <span>Instagram</span>
                </a>
              </div>
              <a
                href={`mailto:${RAGE_BRAND.businessEmail}`}
                className="text-[#181818] font-medium hover:text-[#8C6B37]"
              >
                {RAGE_BRAND.businessEmail}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
