import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  FaqItem,
  PRODUCT_PARTNERS,
  SALON_PROCESS,
  STUDIO_STANDARDS,
} from "../data/salonDetailsData";
import { ShopConfig } from "../types";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/format";

export function FaqAccordionSection({
  kicker,
  title,
  accentWord,
  subtitle,
  items,
  actionLabel,
  onAction,
}: {
  kicker: string;
  title: string;
  accentWord: string;
  subtitle?: string;
  items: FaqItem[];
  actionLabel?: string;
  onAction?: () => void;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              {kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
              {title}{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                {accentWord}
              </span>
              .
            </h2>
            {subtitle && (
              <p className="text-sm text-[#A9A49A] leading-relaxed mt-3.5 max-w-sm">
                {subtitle}
              </p>
            )}
            {actionLabel && onAction && (
              <button
                type="button"
                onClick={onAction}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors"
              >
                <span>{actionLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group"
                  >
                    <span
                      className={`font-display text-base sm:text-lg font-medium transition-colors ${
                        isOpen
                          ? "text-[#F0D8A3]"
                          : "text-[#F6F3EC] group-hover:text-[#F0D8A3]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#DFBA73] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="pb-5 pr-8"
                      >
                        <p className="text-sm text-[#B5AFA5] leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudioStandardsSection({
  kicker = "Salon Standards",
  heading = "Quiet luxury built on",
  accent = "hygiene & trust",
}: {
  kicker?: string;
  heading?: string;
  accent?: string;
}) {
  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
            {kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
            {heading}{" "}
            <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
              {accent}
            </span>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_STANDARDS.map((item) => (
            <article
              key={item.index}
              className="rounded-3xl glass-surface p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-xs text-[#DFBA73] tabular-nums mb-4">
                  {item.index}.
                </p>
                <h3 className="font-display text-lg font-medium text-[#F6F3EC] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A9A49A] leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>
              <p className="text-xs text-[#D6D1C7]/80 pt-4 border-t border-white/[0.07]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnerBrandsSection() {
  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
              Sealed Salon Formulations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
              Backed by{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                global
              </span>{" "}
              pro houses.
            </h2>
          </div>
          <p className="text-xs text-[#A9A49A] max-w-sm">
            Every color tube, keratin bottle, and serum seal is opened fresh at the chair—zero refills, zero dilution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-white/[0.08]">
          {PRODUCT_PARTNERS.map((brand) => (
            <div
              key={brand.name}
              className="py-6 border-b border-white/[0.08] flex flex-col gap-1.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-medium text-[#F6F3EC]">
                  {brand.name}
                </h3>
                <span className="text-xs text-[#8F8A80] shrink-0">
                  {brand.origin}
                </span>
              </div>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                {brand.usedFor}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SalonProcessSection() {
  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
            The Studio Ritual
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
            How every{" "}
            <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
              appointment
            </span>{" "}
            unfolds.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SALON_PROCESS.map((item) => (
            <div
              key={item.step}
              className="pt-5 border-t border-[#DFBA73]/30 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs mb-4">
                  <span className="font-mono text-[#F0D8A3] tabular-nums">
                    {item.step}
                  </span>
                  <span className="font-mono text-[#8F8A80] tabular-nums">
                    {item.duration}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-[#F6F3EC] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A9A49A] leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookingInvitationBand({
  shopConfig,
  heading = "Ready for your next",
  accent = "signature look?",
  subtitle = "Reserve your chair online for zero waiting, message our Mumbra concierge on WhatsApp, or call us directly for bridal & group inquiries.",
  onBookNow,
}: {
  shopConfig: ShopConfig;
  heading?: string;
  accent?: string;
  subtitle?: string;
  onBookNow: () => void;
}) {
  const waUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, I would like to book an appointment or ask about your latest Mumbra offers.`
  );

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl glass-card p-8 sm:p-11 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              {shopConfig.hours}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
              {heading}{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                {accent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#A9A49A] leading-relaxed mt-3 max-w-xl">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold gold-btn transition-all whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium border border-white/15 bg-white/[0.04] text-[#F6F3EC] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#DFBA73]" />
              WhatsApp
            </a>
            <a
              href={buildTelUrl(shopConfig.phone)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium border border-white/12 text-[#D6D1C7] hover:text-[#F6F3EC] hover:border-white/30 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#DFBA73]" />
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
