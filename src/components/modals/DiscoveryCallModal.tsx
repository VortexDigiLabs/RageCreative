import React, { useState } from "react";
import { X, CheckCircle2, Calendar, Phone, Loader2, ArrowUpRight } from "lucide-react";
import { RAGE_BRAND } from "@/lib/rageData";
import RageLogo from "@/components/RageLogo";

interface DiscoveryCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscoveryCallModal({ isOpen, onClose }: DiscoveryCallModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDateTime: "",
    note: "",
  });
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const messageBody = [
        `NEW DISCOVERY CALL REQUEST — RAGE CREATIVE`,
        ``,
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone / WhatsApp: ${formData.phone}`,
        `Preferred Date & Time: ${formData.preferredDateTime}`,
        ``,
        `Optional Note:`,
        formData.note || "—",
        ``,
        `— Submitted via RageCreative.co.za Book a Discovery Call Modal`,
      ].join("\n");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "49bb7a3a-1646-4545-9eeb-73de5ea706cd",
          subject: `[Rage Creative] Discovery Call Request — ${formData.name}`,
          from_name: `${formData.name} via Rage Creative Website`,
          replyto: formData.email,
          message: messageBody,
        }),
      });

      const result = (await response.json()) as { success: boolean; message?: string };
      if (result.success) {
        setIsSubmitting(false);
        setIsConfirmed(true);
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err: unknown) {
      setIsSubmitting(false);
      const message = err instanceof Error ? err.message : "Something went wrong";
      setSubmitError(message);
    }
  };

  const handleResetAndClose = () => {
    setIsConfirmed(false);
    setSubmitError("");
    setFormData({
      name: "",
      email: "",
      phone: "",
      preferredDateTime: "",
      note: "",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#F8F7F5] rounded-3xl border border-[#E6E1D8] shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-7 bg-white border-b border-[#E6E1D8] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <RageLogo size="xs" color="#181818" />
            </div>
            <div className="h-9 w-[1px] bg-[#E6E1D8] hidden sm:block" />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-[0.2em] text-[#8C6B37] font-semibold mb-0.5">
                <Calendar className="w-3 h-3 text-[#C8A46B]" />
                <span>Quick 15-Min Intro Call</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#181818] font-normal">
                {isConfirmed ? "Call Request Received" : "Book a Discovery Call"}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="p-2 text-[#736E67] hover:text-[#181818] hover:bg-[#EDEAE4] rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isConfirmed ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#EDEAE4] text-[#C8A46B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#C8A46B]" />
              </div>

              <div>
                <h4 className="font-serif text-3xl font-normal text-[#181818] mb-2">
                  We'll Be In Touch Shortly.
                </h4>
                <p className="text-sm text-[#66635F] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#181818]">{formData.name}</strong>. Gareth Ellis has received your discovery call request for{" "}
                  <strong className="text-[#181818]">{formData.preferredDateTime}</strong> and will confirm your slot via email or WhatsApp.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E6E1D8] text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between border-b border-[#F0ECE4] pb-2">
                  <span className="text-[#736E67]">Preferred Slot:</span>
                  <span className="font-semibold text-[#181818]">{formData.preferredDateTime}</span>
                </div>
                <div className="flex justify-between border-b border-[#F0ECE4] pb-2">
                  <span className="text-[#736E67]">Your Contact:</span>
                  <span className="font-semibold text-[#181818]">{formData.phone} • {formData.email}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-[#736E67]">Direct Studio Line:</span>
                  <span className="font-semibold text-[#8C6B37]">{RAGE_BRAND.ceo} ({RAGE_BRAND.phone})</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center gap-2 bg-[#181818] text-white text-xs font-semibold px-7 py-3.5 rounded-full hover:bg-[#282828] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#66635F] font-light leading-relaxed">
                Prefer to talk it through? Leave your details and preferred time below and Gareth Ellis will connect for a quick, no-obligation introductory call.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs uppercase font-medium text-[#4A4743] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-base sm:text-xs bg-white border border-[#E6E1D8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-medium text-[#4A4743] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-base sm:text-xs bg-white border border-[#E6E1D8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#181818]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-medium text-[#4A4743] mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+27 72 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-base sm:text-xs bg-white border border-[#E6E1D8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-medium text-[#4A4743] mb-1">
                    Preferred Date &amp; Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Thursday at 10:00 AM"
                    value={formData.preferredDateTime}
                    onChange={(e) => setFormData({ ...formData, preferredDateTime: e.target.value })}
                    className="w-full text-base sm:text-xs bg-white border border-[#E6E1D8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#181818]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-medium text-[#4A4743] mb-1">
                  Short Note <span className="normal-case text-[#8C877E] font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Anything quick you'd like us to know before we chat..."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full text-base sm:text-xs bg-white border border-[#E6E1D8] rounded-xl p-3 outline-none focus:border-[#181818] resize-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E6E1D8]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#736E67] font-mono">
                  <Phone className="w-3 h-3 text-[#C8A46B]" />
                  <span>Direct with {RAGE_BRAND.ceo}</span>
                </span>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#181818] text-white text-xs font-semibold px-7 py-3 rounded-full hover:bg-[#282828] transition-colors cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C8A46B]" />
                      <span>Booking Call...</span>
                    </>
                  ) : (
                    <>
                      <span>Book Discovery Call</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C8A46B]" />
                    </>
                  )}
                </button>
              </div>

              {submitError && (
                <p className="mt-2 text-xs text-red-600 text-center">
                  {submitError} — email us at{" "}
                  <a href="mailto:hello@ragecreative.co.za" className="font-mono underline">
                    hello@ragecreative.co.za
                  </a>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
