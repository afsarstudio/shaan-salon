import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, MessageCircle, Copy, Check, ArrowUpRight, Clock } from "lucide-react";
import { Language, ShopConfig } from "../types";
import { UI_COPY } from "../data/salonData";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/format";

interface VisitMumbraSectionProps {
  language: Language;
  shopConfig: ShopConfig;
}

export function VisitMumbraSection({ language, shopConfig }: VisitMumbraSectionProps) {
  const copy = UI_COPY[language].visit;
  const [copied, setCopied] = useState(false);

  const fullAddress = `${shopConfig.addressLine1}, ${shopConfig.addressLine2}, ${shopConfig.cityLabel}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    language === "hinglish"
      ? `Hello ${shopConfig.name}, mujhe Mumbra salon location aur slot availability jaanni hai.`
      : `Hello ${shopConfig.name}, I would like to check slot availability and directions to your Mumbra salon.`
  );

  return (
    <section id="visit" className="relative py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Location Info */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-4">{copy.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.1] text-balance">
                {language === "hinglish" ? (
                  <>
                    Mumbra Station se sirf kuch <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em]">minute</span> door.
                  </>
                ) : (
                  <>
                    Minutes from Mumbra Station, crafted for <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em]">calm</span>.
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#A9A49A] leading-relaxed mt-4">
                {copy.subtitle}
              </p>

              <div className="mt-8 space-y-5 text-sm pt-6 border-t border-white/[0.08]">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#DFBA73]/12 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#DFBA73]" />
                  </div>
                  <div>
                    <p className="text-[#F6F3EC] font-medium">{shopConfig.addressLine1}</p>
                    <p className="text-[#A9A49A] mt-0.5">{shopConfig.addressLine2}</p>
                    <p className="text-[#A9A49A]">{shopConfig.cityLabel}</p>
                    <p className="text-xs text-[#DFBA73] mt-1">{shopConfig.landmark}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-white/[0.05] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#DFBA73]" />
                  </div>
                  <p className="text-[#EDE9E0] tabular-nums">{shopConfig.hours}</p>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-white/[0.05] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#DFBA73]" />
                  </div>
                  <a
                    href={buildTelUrl(shopConfig.phone)}
                    className="font-mono text-[#EDE9E0] hover:text-[#DFBA73] transition-colors tabular-nums"
                  >
                    {shopConfig.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold gold-btn transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                {copy.waBtn}
              </a>
              <a
                href={buildTelUrl(shopConfig.phone)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium border border-white/15 bg-white/[0.03] text-[#F6F3EC] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#DFBA73]" />
                {copy.callBtn}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs text-[#A9A49A] hover:text-[#F6F3EC] transition-colors whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#DFBA73]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? copy.copiedMsg : copy.copyBtn}
              </button>
            </div>
          </div>

          {/* Right Sleek Obsidian Vector Map */}
          <div className="lg:col-span-7 relative min-h-[380px] bg-[#0B0B0E] border-t lg:border-t-0 lg:border-l border-white/[0.07] overflow-hidden p-7 sm:p-10 flex flex-col justify-between">
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
              viewBox="0 0 680 460"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="salonBeacon" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#DFBA73" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#DFBA73" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Soft Topographic Grid */}
              <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                <line x1="0" y1="92" x2="680" y2="92" />
                <line x1="0" y1="184" x2="680" y2="184" />
                <line x1="0" y1="276" x2="680" y2="276" />
                <line x1="0" y1="368" x2="680" y2="368" />
                <line x1="136" y1="0" x2="136" y2="460" />
                <line x1="272" y1="0" x2="272" y2="460" />
                <line x1="408" y1="0" x2="408" y2="460" />
                <line x1="544" y1="0" x2="544" y2="460" />
              </g>
              {/* Highway Curve */}
              <path
                d="M -40 390 C 120 330, 220 280, 340 230 S 540 120, 720 75"
                fill="none"
                stroke="#DFBA73"
                strokeOpacity="0.55"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Secondary Arterial */}
              <path
                d="M 110 -20 C 180 120, 260 185, 340 230 S 470 350, 560 480"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              {/* Ambient Pin Halo */}
              <circle cx="340" cy="230" r="88" fill="url(#salonBeacon)" />
              <circle cx="340" cy="230" r="28" fill="none" stroke="#DFBA73" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx="340" cy="230" r="7" fill="#DFBA73" />
              <circle cx="155" cy="316" r="4.5" fill="#EDE9E0" fillOpacity="0.5" />
              <circle cx="515" cy="142" r="4.5" fill="#EDE9E0" fillOpacity="0.5" />
            </svg>

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide">{copy.mapTitle}</p>
                <p className="text-sm text-[#A9A49A] mt-1">{copy.mapSubtitle}</p>
              </div>
              <span className="font-mono text-xs text-[#A9A49A] tabular-nums shrink-0">
                19.1759° N, 73.0226° E
              </span>
            </div>

            <div className="relative z-10 my-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl glass-surface">
                <p className="text-[#F6F3EC] font-medium">Mumbra Station</p>
                <p className="text-[#A9A49A] mt-1 tabular-nums">5 min auto ride</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#1A160E]/90 border border-[#DFBA73]/40 backdrop-blur-md">
                <p className="text-[#F0D8A3] font-semibold truncate">{shopConfig.name}</p>
                <p className="text-[#C7C1B6] mt-1">Amrut Nagar Main Rd</p>
              </div>
              <div className="p-4 rounded-2xl glass-surface">
                <p className="text-[#F6F3EC] font-medium">Shilphata Circle</p>
                <p className="text-[#A9A49A] mt-1 tabular-nums">12 min via Hwy</p>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
              <p className="text-xs text-[#A9A49A]">
                {language === "hinglish"
                  ? "Parking aur private bridal entrance available."
                  : "Parking & private bridal suite entrance available."}
              </p>
              <a
                href={shopConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white/[0.07] hover:bg-[#DFBA73] text-[#F6F3EC] hover:text-[#080809] transition-colors whitespace-nowrap shrink-0"
              >
                {copy.directionsBtn}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
