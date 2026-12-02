import React, { useState } from "react";
import { RAGE_BRAND } from "@/lib/rageData";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  ExternalLink,
  Calendar,
  Briefcase,
  Loader2,
} from "lucide-react";
import RageLogo from "./RageLogo";

interface ContactSectionProps {
  onSuccessNotification?: (message: string) => void;
  preselectedService?: string;
}

type ContactPathway = "project" | "call";

export default function ContactSection({
  onSuccessNotification,
  preselectedService,
}: ContactSectionProps) {
  const [activePathway, setActivePathway] = useState<ContactPathway>("project");

  // ── Pathway 1: Start Your Project (Detailed Enquiry) ──────────────────────
  const [projectForm, setProjectForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: preselectedService || "Brand Accelerator R4000",
    budget: "R4,000 (Brand Accelerator)",
    timeline: "Within 1 Month",
    message: "",
  });
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [projectSubmitting, setProjectSubmitting] = useState(false);
  const [projectError, setProjectError] = useState("");
  const [projectMailtoUrl, setProjectMailtoUrl] = useState("");

  // ── Pathway 2: Book a Discovery Call (Lightweight Intro Call) ─────────────
  const [callForm, setCallForm] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDateTime: "",
    note: "",
  });
  const [callSubmitted, setCallSubmitted] = useState(false);
  const [callSubmitting, setCallSubmitting] = useState(false);
  const [callError, setCallError] = useState("");
  const [callMailtoUrl, setCallMailtoUrl] = useState("");

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProjectSubmitting(true);
    setProjectError("");

    const subject = encodeURIComponent(
      `[Rage Creative Brief] ${projectForm.projectType} — ${projectForm.name}`
    );
    const body = encodeURIComponent(
      `NEW PROJECT BRIEF — RAGE CREATIVE\n` +
        `----------------------------------------\n\n` +
        `Client Name: ${projectForm.name}\n` +
        `Company / Brand: ${projectForm.company}\n` +
        `Email Address: ${projectForm.email}\n` +
        `Phone / WhatsApp: ${projectForm.phone}\n` +
        `Project Scope: ${projectForm.projectType}\n` +
        `Anticipated Budget: ${projectForm.budget}\n` +
        `Target Timeline: ${projectForm.timeline}\n\n` +
        `Project Summary & Objectives:\n` +
        `${projectForm.message}\n\n` +
        `----------------------------------------\n` +
        `Transmitted to: hello@ragecreative.co.za`
    );
    setProjectMailtoUrl(`mailto:hello@ragecreative.co.za?subject=${subject}&body=${body}`);

    try {
      const messageBody = [
        `NEW PROJECT BRIEF — RAGE CREATIVE`,
        ``,
        `Client Name: ${projectForm.name}`,
        `Company / Brand: ${projectForm.company}`,
        `Email: ${projectForm.email}`,
        `Phone / WhatsApp: ${projectForm.phone}`,
        `Primary Project Scope: ${projectForm.projectType}`,
        `Anticipated Budget: ${projectForm.budget}`,
        `Target Timeline: ${projectForm.timeline}`,
        ``,
        `Brief Summary / Objectives:`,
        projectForm.message,
        ``,
        `— Submitted via RageCreative.co.za (Start Your Project)`,
      ].join("\n");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "49bb7a3a-1646-4545-9eeb-73de5ea706cd",
          subject: `[Rage Creative Brief] ${projectForm.projectType} — ${projectForm.name} (${projectForm.company})`,
          from_name: `${projectForm.name} via Rage Creative Website`,
          replyto: projectForm.email,
          message: messageBody,
        }),
      });

      const result = (await response.json()) as { success: boolean; message?: string };
      if (result.success) {
        setProjectSubmitting(false);
        setProjectSubmitted(true);
        if (onSuccessNotification) {
          onSuccessNotification(
            "Project brief received! Gareth Ellis & the Rage Creative team will respond within 24 hours."
          );
        }
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err: unknown) {
      setProjectSubmitting(false);
      const message = err instanceof Error ? err.message : "Something went wrong";
      setProjectError(message);
    }
  };

  const handleCallSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCallSubmitting(true);
    setCallError("");

    const subject = encodeURIComponent(
      `[Rage Creative] Discovery Call Request — ${callForm.name}`
    );
    const body = encodeURIComponent(
      `NEW DISCOVERY CALL REQUEST — RAGE CREATIVE\n` +
        `----------------------------------------\n\n` +
        `Name: ${callForm.name}\n` +
        `Email Address: ${callForm.email}\n` +
        `Phone / WhatsApp: ${callForm.phone}\n` +
        `Preferred Date & Time: ${callForm.preferredDateTime}\n\n` +
        `Optional Note:\n` +
        `${callForm.note || "—"}\n\n` +
        `----------------------------------------\n` +
        `Transmitted to: hello@ragecreative.co.za`
    );
    setCallMailtoUrl(`mailto:hello@ragecreative.co.za?subject=${subject}&body=${body}`);

    try {
      const messageBody = [
        `NEW DISCOVERY CALL REQUEST — RAGE CREATIVE`,
        ``,
        `Name: ${callForm.name}`,
        `Email: ${callForm.email}`,
        `Phone / WhatsApp: ${callForm.phone}`,
        `Preferred Date & Time: ${callForm.preferredDateTime}`,
        ``,
        `Optional Note:`,
        callForm.note || "—",
        ``,
        `— Submitted via RageCreative.co.za (Book a Discovery Call)`,
      ].join("\n");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "49bb7a3a-1646-4545-9eeb-73de5ea706cd",
          subject: `[Rage Creative] Discovery Call Request — ${callForm.name}`,
          from_name: `${callForm.name} via Rage Creative Website`,
          replyto: callForm.email,
          message: messageBody,
        }),
      });

      const result = (await response.json()) as { success: boolean; message?: string };
      if (result.success) {
        setCallSubmitting(false);
        setCallSubmitted(true);
        if (onSuccessNotification) {
          onSuccessNotification(
            "Discovery call request received! Gareth Ellis will confirm your slot shortly."
          );
        }
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err: unknown) {
      setCallSubmitting(false);
      const message = err instanceof Error ? err.message : "Something went wrong";
      setCallError(message);
    }
  };

  return (
    <section id="contact" className="py-14 md:py-20 bg-[#F8F7F5] border-t border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Top Headline */}
        <div className="mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] font-semibold text-[#8C6B37] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A46B]" />
            <span>Connect With The Studio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#181818] leading-[1.08] tracking-[-0.01em] mb-4">
            Let's Start{" "}
            <span className="italic font-light">A Conversation.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#66635F] leading-relaxed font-light max-w-3xl">
            Choose how you'd like to connect — submit a detailed project brief or book a quick
            introductory discovery call directly with our studio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Leadership Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#181818] text-white p-8 sm:p-10 rounded-3xl border border-white/10 shadow-xl space-y-6 transition-all duration-300 hover:border-[#C8A46B]/90 hover:shadow-[0_0_28px_rgba(200,164,107,0.35),inset_0_0_12px_rgba(200,164,107,0.08)]">
              <div className="border-b border-white/10 pb-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-3xl font-normal text-white">
                    {RAGE_BRAND.ceo}
                  </h3>
                  <RageLogo
                    size="sm"
                    color="#FFFFFF"
                    align="right"
                    className="shrink-0"
                  />
                </div>
                <span className="text-xs text-[#D4CEBF] font-medium block mt-1">
                  {RAGE_BRAND.ceoTitle}
                </span>
              </div>

              <div className="space-y-5 text-sm text-[#D4CEBF]">
                {/* Direct Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C8A46B] mt-1 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#A8A296] block">
                      Direct Line
                    </span>
                    <a
                      href={`tel:${RAGE_BRAND.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-white hover:text-[#C8A46B] transition-colors"
                    >
                      {RAGE_BRAND.phone}
                    </a>
                  </div>
                </div>

                {/* Direct Inquiries */}
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#C8A46B] mt-1 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#A8A296] block">
                      Studio Email
                    </span>
                    <a
                      href={`mailto:${RAGE_BRAND.businessEmail}`}
                      className="font-mono text-sm font-semibold text-white hover:text-[#C8A46B] transition-colors block"
                    >
                      {RAGE_BRAND.businessEmail}
                    </a>
                    <span className="text-xs text-[#A8A296]">
                      Direct inbox for client briefs &amp; inquiries
                    </span>
                  </div>
                </div>

                {/* Studio Location */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C8A46B] mt-1 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#A8A296] block">
                      Physical Studio
                    </span>
                    <span className="font-medium text-white leading-snug block">
                      {RAGE_BRAND.address}
                    </span>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="pt-2 border-t border-white/10">
                  <span className="text-[11px] uppercase tracking-wider text-[#A8A296] block mb-2">
                    Official Social Channels
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={RAGE_BRAND.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C8A46B] text-white hover:text-[#181818] border border-white/10 text-xs font-medium transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5 text-[#C8A46B] group-hover:text-[#181818] transition-colors" />
                      <span>Facebook</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                    <a
                      href={RAGE_BRAND.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C8A46B] text-white hover:text-[#181818] border border-white/10 text-xs font-medium transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C8A46B] group-hover:text-[#181818] transition-colors" />
                      <span>Instagram</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Turnaround Commitment Card */}
            <div className="p-6 rounded-2xl bg-[#EDEAE4]/70 border border-[#E0DBD2] flex items-center gap-4 transition-all duration-300 hover:border-[#C8A46B]/85 hover:shadow-[0_0_24px_rgba(200,164,107,0.28),0_0_0_1px_rgba(200,164,107,0.3)]">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Clock className="w-5 h-5 text-[#C8A46B]" />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#181818]">
                  24-Hour Response Commitment
                </h4>
                <p className="text-xs text-[#66635F] leading-relaxed">
                  Every inquiry receives an initial strategic review directly from Gareth Ellis and
                  senior studio creatives.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Two Distinct Pathways + Dedicated Form Views */}
          <div className="lg:col-span-7 bg-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-[#E6E1D8] shadow-sm transition-all duration-300 hover:border-[#C8A46B]/85 hover:shadow-[0_0_28px_rgba(200,164,107,0.32),0_0_0_1px_rgba(200,164,107,0.35)]">
            {/* Two Clear Entry Points (Pathway Switcher) */}
            <div
              role="tablist"
              aria-label="Choose contact pathway"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 pb-6 border-b border-[#F0ECE4]"
            >
              <button
                id="contact-pathway-project"
                type="button"
                role="tab"
                aria-selected={activePathway === "project"}
                onClick={() => setActivePathway("project")}
                className={`group flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  activePathway === "project"
                    ? "bg-[#C8A46B] border-[#C8A46B] text-[#141414] shadow-md"
                    : "bg-[#F8F7F5] border-[#E6E1D8] text-[#181818] hover:border-[#C8A46B]/60 hover:bg-[#EDEAE4]/50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      activePathway === "project"
                        ? "bg-[#141414]/15 text-[#141414]"
                        : "bg-white text-[#8C6B37] border border-[#E6E1D8]"
                    }`}
                  >
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">
                      Start Your Project
                    </span>
                    <span
                      className={`block text-[11px] truncate ${
                        activePathway === "project" ? "text-[#141414]/80" : "text-[#736E67]"
                      }`}
                    >
                      Detailed project enquiry
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                id="contact-pathway-call"
                type="button"
                role="tab"
                aria-selected={activePathway === "call"}
                onClick={() => setActivePathway("call")}
                className={`group flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  activePathway === "call"
                    ? "bg-[#181818] border-[#181818] text-white shadow-md"
                    : "bg-[#F8F7F5] border-[#E6E1D8] text-[#181818] hover:border-[#181818]/40 hover:bg-[#EDEAE4]/50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      activePathway === "call"
                        ? "bg-white/15 text-[#C8A46B]"
                        : "bg-white text-[#8C6B37] border border-[#E6E1D8]"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">
                      Book a Discovery Call
                    </span>
                    <span
                      className={`block text-[11px] truncate ${
                        activePathway === "call" ? "text-[#D4CEBF]" : "text-[#736E67]"
                      }`}
                    >
                      Quick introductory call
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className={`w-4 h-4 shrink-0 ${
                    activePathway === "call" ? "text-[#C8A46B]" : ""
                  }`}
                />
              </button>
            </div>

            {/* ── DEDICATED VIEW 1: START YOUR PROJECT FORM ───────────────── */}
            {activePathway === "project" && (
              <div role="tabpanel" aria-labelledby="contact-pathway-project">
                {projectSubmitted ? (
                  <div className="text-center py-6 sm:py-10 space-y-5 animate-in fade-in duration-300">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EDEAE4] text-[#C8A46B] flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9 text-[#C8A46B]" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-[#8C6B37] font-semibold">
                        Brief Confirmed &amp; Queued
                      </span>
                      <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#181818]">
                        Thank You, {projectForm.name}.
                      </h3>
                    </div>

                    <p className="text-sm text-[#66635F] max-w-md mx-auto leading-relaxed">
                      Your project brief for{" "}
                      <strong className="text-[#181818]">{projectForm.company}</strong> has been
                      routed to{" "}
                      <span className="font-mono text-[#181818] font-medium">
                        {RAGE_BRAND.businessEmail}
                      </span>
                      . Gareth Ellis and the production team will review your objectives and connect
                      within 24 hours.
                    </p>

                    <div className="pt-2">
                      <div className="p-4 rounded-2xl bg-[#EDEAE4]/60 border border-[#D9D3C8] max-w-md mx-auto space-y-3">
                        <p className="text-xs text-[#736E67]">
                          Need an immediate copy or want to send directly from your email app?
                        </p>
                        <a
                          href={projectMailtoUrl}
                          className="inline-flex items-center gap-2 bg-[#181818] hover:bg-[#282828] text-white text-xs font-semibold px-6 py-2.5 rounded-full transition-all shadow-sm"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C8A46B]" />
                          <span>Launch In Email Client</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProjectSubmitted(false);
                        setProjectForm({
                          name: "",
                          company: "",
                          email: "",
                          phone: "",
                          projectType: "Brand Accelerator R4000",
                          budget: "R4,000 (Brand Accelerator)",
                          timeline: "Within 1 Month",
                          message: "",
                        });
                      }}
                      className="text-xs font-semibold text-[#8C6B37] hover:text-[#181818] underline underline-offset-4 cursor-pointer mt-2 inline-block transition-colors"
                    >
                      Send another project enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleProjectSubmit} className="space-y-5">
                    <div className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#181818]">
                          Start Your Project Brief
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C6B37] px-2.5 py-1 rounded-full bg-[#EDEAE4] self-start sm:self-auto">
                          to: {RAGE_BRAND.businessEmail}
                        </span>
                      </div>
                      <p className="text-xs text-[#736E67] mt-1 font-light">
                        Share your project scope, budget, timeline, and goals so we can prepare a
                        tailored studio response.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={projectForm.name}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, name: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Company / Brand *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Vesper Studios"
                          value={projectForm.company}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, company: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="sarah@company.com"
                          value={projectForm.email}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, email: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+27 72 000 0000"
                          value={projectForm.phone}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, phone: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Project Type
                        </label>
                        <select
                          value={projectForm.projectType}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, projectType: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-3.5 py-3 outline-none transition-colors cursor-pointer"
                        >
                          <option value="Brand Accelerator R4000">Brand Accelerator R4000</option>
                          <option value="Brand & Identity">Brand &amp; Identity</option>
                          <option value="Creative Design and Content Production">
                            Creative Design &amp; Production
                          </option>
                          <option value="Social media management">Social Media Management</option>
                          <option value="Digital Experiences: Websites & Apps">
                            Websites &amp; Apps
                          </option>
                          <option value="Strategic Marketing & Paid Advertising">
                            Strategic Marketing &amp; Ads
                          </option>
                          <option value="AI Creative Studio">AI Creative Studio</option>
                          <option value="Comprehensive Studio Retainer">Studio Retainer</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Budget (ZAR)
                        </label>
                        <select
                          value={projectForm.budget}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, budget: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-3.5 py-3 outline-none transition-colors cursor-pointer"
                        >
                          <option value="R4,000 (Brand Accelerator)">
                            R4,000 (Accelerator)
                          </option>
                          <option value="R10,000 – R25,000">R10,000 – R25,000</option>
                          <option value="R25,000 – R60,000">R25,000 – R60,000</option>
                          <option value="R60,000 – R150,000+">R60,000 – R150,000+</option>
                          <option value="Flexible / Retainer Discussion">
                            Flexible / Retainer
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Timeline
                        </label>
                        <select
                          value={projectForm.timeline}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, timeline: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-3.5 py-3 outline-none transition-colors cursor-pointer"
                        >
                          <option value="Immediate (1–2 weeks)">Immediate (1–2 wks)</option>
                          <option value="Within 1 Month">Within 1 Month</option>
                          <option value="1–3 Months">1–3 Months</option>
                          <option value="Flexible / Exploring">Flexible / Exploring</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                        Brief Summary &amp; Objectives *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about what you want to build or launch, key deadlines, or specific visual aspirations..."
                        value={projectForm.message}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, message: e.target.value })
                        }
                        className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl p-4 outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="space-y-3 pt-1">
                      <button
                        type="submit"
                        disabled={projectSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2.5 bg-[#181818] hover:bg-[#282828] text-white text-sm font-semibold py-4 rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {projectSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#C8A46B]" />
                            <span>Transmitting Project Brief...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Project Brief to hello@ragecreative.co.za</span>
                            <ArrowUpRight className="w-4 h-4 text-[#C8A46B]" />
                          </>
                        )}
                      </button>

                      {projectError && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 text-center">
                          {projectError} — or email us directly at{" "}
                          <a
                            href="mailto:hello@ragecreative.co.za"
                            className="font-mono font-semibold underline"
                          >
                            hello@ragecreative.co.za
                          </a>
                        </div>
                      )}

                      <div className="text-center">
                        <span className="text-[11px] text-[#8C877E]">
                          Direct routing to Gareth Ellis • No third-party spam • 24-hr turnaround
                        </span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* ── DEDICATED VIEW 2: BOOK A DISCOVERY CALL FORM ────────────── */}
            {activePathway === "call" && (
              <div role="tabpanel" aria-labelledby="contact-pathway-call">
                {callSubmitted ? (
                  <div className="text-center py-6 sm:py-10 space-y-5 animate-in fade-in duration-300">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EDEAE4] text-[#C8A46B] flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9 text-[#C8A46B]" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-[#8C6B37] font-semibold">
                        Discovery Call Requested
                      </span>
                      <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#181818]">
                        We'll Speak Soon, {callForm.name}.
                      </h3>
                    </div>

                    <p className="text-sm text-[#66635F] max-w-md mx-auto leading-relaxed">
                      Your request for a discovery call at{" "}
                      <strong className="text-[#181818]">{callForm.preferredDateTime}</strong> has
                      been sent to{" "}
                      <span className="font-mono text-[#181818] font-medium">
                        {RAGE_BRAND.businessEmail}
                      </span>
                      . Gareth Ellis will confirm your slot via email or WhatsApp.
                    </p>

                    <div className="pt-2">
                      <div className="p-4 rounded-2xl bg-[#EDEAE4]/60 border border-[#D9D3C8] max-w-md mx-auto space-y-3">
                        <p className="text-xs text-[#736E67]">
                          Want to send a direct copy from your email app?
                        </p>
                        <a
                          href={callMailtoUrl}
                          className="inline-flex items-center gap-2 bg-[#181818] hover:bg-[#282828] text-white text-xs font-semibold px-6 py-2.5 rounded-full transition-all shadow-sm"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C8A46B]" />
                          <span>Launch In Email Client</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCallSubmitted(false);
                        setCallForm({
                          name: "",
                          email: "",
                          phone: "",
                          preferredDateTime: "",
                          note: "",
                        });
                      }}
                      className="text-xs font-semibold text-[#8C6B37] hover:text-[#181818] underline underline-offset-4 cursor-pointer mt-2 inline-block transition-colors"
                    >
                      Book another call slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCallSubmit} className="space-y-5">
                    <div className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#181818]">
                          Book a Discovery Call
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C6B37] px-2.5 py-1 rounded-full bg-[#EDEAE4] self-start sm:self-auto">
                          15-Min Intro Call
                        </span>
                      </div>
                      <p className="text-xs text-[#736E67] mt-1 font-light">
                        Just the essentials — leave your contact details and preferred time and
                        Gareth Ellis will confirm your introductory call.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={callForm.name}
                          onChange={(e) => setCallForm({ ...callForm, name: e.target.value })}
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="sarah@company.com"
                          value={callForm.email}
                          onChange={(e) => setCallForm({ ...callForm, email: e.target.value })}
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+27 72 000 0000"
                          value={callForm.phone}
                          onChange={(e) => setCallForm({ ...callForm, phone: e.target.value })}
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                          Preferred Date &amp; Time *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Thursday at 10:00 AM"
                          value={callForm.preferredDateTime}
                          onChange={(e) =>
                            setCallForm({ ...callForm, preferredDateTime: e.target.value })
                          }
                          className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl px-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4743] mb-1.5">
                        Short Note{" "}
                        <span className="normal-case font-normal text-[#8C877E]">(Optional)</span>
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Anything quick you'd like to touch on during the call..."
                        value={callForm.note}
                        onChange={(e) => setCallForm({ ...callForm, note: e.target.value })}
                        className="w-full text-base sm:text-sm bg-[#F8F7F5] border border-[#E6E1D8] focus:border-[#181818] focus:bg-white rounded-xl p-4 outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="space-y-3 pt-1">
                      <button
                        type="submit"
                        disabled={callSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2.5 bg-[#181818] hover:bg-[#282828] text-white text-sm font-semibold py-4 rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {callSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#C8A46B]" />
                            <span>Requesting Discovery Call...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Discovery Call</span>
                            <ArrowUpRight className="w-4 h-4 text-[#C8A46B]" />
                          </>
                        )}
                      </button>

                      {callError && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 text-center">
                          {callError} — or email us directly at{" "}
                          <a
                            href="mailto:hello@ragecreative.co.za"
                            className="font-mono font-semibold underline"
                          >
                            hello@ragecreative.co.za
                          </a>
                        </div>
                      )}

                      <div className="text-center">
                        <span className="text-[11px] text-[#8C877E]">
                          No-obligation intro call with Gareth Ellis • Confirmed via email or
                          WhatsApp
                        </span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="mt-12 md:mt-16 text-center border-t border-[#E6E1D8] pt-10">
          <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#181818] mb-4">
            Ready To Build Something{" "}
            <span className="italic font-light">Worth Remembering?</span>
          </h3>
          <p className="text-base sm:text-lg text-[#66635F] max-w-xl mx-auto mb-8 font-light">
            Whether you're launching a new business, refreshing an existing brand or looking for a
            creative partner, we'd love to hear your story.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${RAGE_BRAND.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 bg-[#181818] text-white text-xs font-medium px-6 py-3 rounded-full hover:bg-[#282828] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8A46B]" />
              <span>Call Gareth Ellis: {RAGE_BRAND.phone}</span>
            </a>
            <a
              href={`mailto:${RAGE_BRAND.businessEmail}`}
              className="inline-flex items-center gap-2 border border-[#D9D3C8] bg-white text-[#181818] text-xs font-medium px-6 py-3 rounded-full hover:border-[#181818] transition-colors font-mono"
            >
              <Mail className="w-3.5 h-3.5 text-[#C8A46B]" />
              <span>{RAGE_BRAND.businessEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
