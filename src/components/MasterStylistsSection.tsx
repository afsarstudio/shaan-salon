import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Language, ShopConfig, StylistProfile } from "../types";
import {
  GENERAL_FAQS,
  STYLIST_EXTRA_DETAILS,
} from "../data/salonDetailsData";
import { buildWhatsAppUrl } from "../utils/format";
import { SalonImage } from "./SalonImage";
import {
  BookingInvitationBand,
  FaqAccordionSection,
  StudioStandardsSection,
} from "./SalonDetailBlocks";
import { StylistCredentialsSection } from "./SalonRichSections";

interface MasterStylistsSectionProps {
  language: Language;
  shopConfig: ShopConfig;
  stylists: StylistProfile[];
  onBookStylist: (stylistValue: string, recommendedServiceId: string) => void;
  standalone?: boolean;
}

export function MasterStylistsSection({
  language,
  shopConfig,
  stylists,
  onBookStylist,
  standalone = false,
}: MasterStylistsSectionProps) {
  const bridalWaUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, I would like to inquire about a private ladies / bridal consultation with Zoya Shaikh.`
  );

  return (
    <div id="stylists">
      <section
        className={
          standalone
            ? "relative pt-28 pb-12 lg:pt-32 lg:pb-16"
            : "relative py-12 lg:py-16 border-t border-white/[0.06]"
        }
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                Master Stylists
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                Meet the{" "}
                <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                  masters
                </span>{" "}
                behind every look.
              </h1>
              <p className="text-sm sm:text-base text-[#A9A49A] leading-relaxed mt-3.5 max-w-xl">
                Senior specialists trusted across Mumbra for architectural cuts, razor fades, hand-painted color, and private bridal artistry. Choose your artist directly for zero-rush chair time.
              </p>
            </div>

            <div className="text-xs font-mono text-[#A9A49A] tabular-nums shrink-0 lg:text-right">
              <p className="text-[#F0D8A3]">29+ Combined Years</p>
              <p className="mt-1">Consultation Included · Zero Rush</p>
            </div>
          </div>

          {/* 3-Column Master Stylist Portrait Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stylists.map((stylist, idx) => {
              const displayName = stylist.isOwner
                ? shopConfig.ownerStylist
                : stylist.name;
              const resolvedStylistOption = stylist.isOwner
                ? `${shopConfig.ownerStylist} (Founder & Master Stylist)`
                : stylist.bookingStylistValue;
              const extra = STYLIST_EXTRA_DETAILS[stylist.id];

              const waText = `Hello ${shopConfig.name}, I would like to book an appointment with ${displayName} (${stylist.role.en}).`;

              return (
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  key={stylist.id}
                  className="group rounded-3xl glass-card overflow-hidden flex flex-col hover:border-[#DFBA73]/40 transition-colors"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#121215]">
                    <SalonImage
                      src={stylist.image}
                      alt={stylist.imageAlt}
                      fallbackTitle={displayName}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/25 to-transparent"
                    />

                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="text-[11px] font-mono text-[#F0D8A3] tabular-nums mb-1.5">
                        {stylist.experienceTag[language]}
                      </p>
                      <h2 className="font-display text-2xl font-medium tracking-tight text-[#F6F3EC] leading-tight">
                        {displayName}
                      </h2>
                      <p className="text-xs font-medium text-[#D6D1C7]/85 mt-1">
                        {stylist.role[language]}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
                    <p className="text-sm text-[#B5AFA5] leading-relaxed">
                      {stylist.bio[language]}
                    </p>

                    <p className="text-xs text-[#EDE9E0] leading-relaxed">
                      {stylist.specializations[language].join(" · ")}
                    </p>

                    {extra && (
                      <div className="pt-3 border-t border-white/[0.07] space-y-2 text-xs">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[#8F8A80] shrink-0">Best for</span>
                          <span className="text-[#D6D1C7] text-right">
                            {extra.bestFor}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[#8F8A80] shrink-0">Languages</span>
                          <span className="text-[#D6D1C7] text-right">
                            {extra.languages}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[#8F8A80] shrink-0">Chair slot</span>
                          <span className="font-mono text-[#F0D8A3] text-right tabular-nums">
                            {extra.chairTime}
                          </span>
                        </div>
                      </div>
                    )}

                    <p className="text-[11px] font-mono text-[#7E7A72] tabular-nums mt-auto pt-1">
                      {stylist.availabilityNote[language]}
                    </p>

                    <div className="flex items-center gap-2.5 pt-3 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() =>
                          onBookStylist(
                            resolvedStylistOption,
                            stylist.recommendedServiceId
                          )
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                      >
                        {`Book ${displayName.split(" ")[0]}`}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(shopConfig.whatsappNumber, waText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${displayName}`}
                        className="w-10 h-10 rounded-full bg-black/60 border border-white/15 hover:border-[#DFBA73] flex items-center justify-center text-[#DFBA73] transition-colors shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {standalone && (
        <>
          {/* Detailed Stylist Craft & Signature Looks Matrix */}
          <section className="py-12 lg:py-16 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                  Who Should You Book?
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
                  Matched by hair texture &{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    specialty
                  </span>
                  .
                </h2>
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {stylists.map((stylist) => {
                  const displayName = stylist.isOwner
                    ? shopConfig.ownerStylist
                    : stylist.name;
                  const extra = STYLIST_EXTRA_DETAILS[stylist.id];
                  const resolvedStylistOption = stylist.isOwner
                    ? `${shopConfig.ownerStylist} (Founder & Master Stylist)`
                    : stylist.bookingStylistValue;

                  if (!extra) return null;

                  return (
                    <div
                      key={stylist.id}
                      className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                    >
                      <div className="lg:col-span-3">
                        <h3 className="font-display text-xl font-medium text-[#F6F3EC]">
                          {displayName}
                        </h3>
                        <p className="text-xs text-[#DFBA73] mt-1">
                          {stylist.role[language]}
                        </p>
                      </div>

                      <div className="lg:col-span-4">
                        <p className="text-xs text-[#8F8A80] mb-1.5">
                          Studio Note
                        </p>
                        <p className="text-sm text-[#C7C1B6] leading-relaxed">
                          {extra.specialtyNote}
                        </p>
                      </div>

                      <div className="lg:col-span-3">
                        <p className="text-xs text-[#8F8A80] mb-1.5">
                          Signature Looks
                        </p>
                        <p className="text-sm text-[#F1EDE4] leading-relaxed">
                          {extra.signatureLooks.join(" · ")}
                        </p>
                      </div>

                      <div className="lg:col-span-2 lg:flex lg:justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            onBookStylist(
                              resolvedStylistOption,
                              stylist.recommendedServiceId
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium border border-[#DFBA73]/40 text-[#F0D8A3] hover:bg-[#DFBA73] hover:text-[#080809] transition-colors whitespace-nowrap"
                        >
                          Reserve
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Private Bridal & Ladies Sanctuary Callout */}
              <div className="mt-10 rounded-3xl glass-surface p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                    Private Ladies & Hijab-Friendly Section
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#F6F3EC]">
                    Prefer dedicated privacy for color, keratin, or bridal trials?
                  </h3>
                  <p className="text-sm text-[#A9A49A] leading-relaxed mt-2">
                    Request our enclosed suite with Zoya Shaikh and senior female assistants when scheduling. One family guest may accompany you comfortably.
                  </p>
                </div>
                <a
                  href={bridalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Request Private Suite
                </a>
              </div>
            </div>
          </section>

          <StylistCredentialsSection />

          <StudioStandardsSection
            kicker="Our Team Promise"
            heading="Craft standards across every"
            accent="chair"
          />

          <FaqAccordionSection
            kicker="Booking Questions"
            title="Common questions about our"
            accentWord="stylists"
            items={GENERAL_FAQS.slice(0, 3)}
          />

          <BookingInvitationBand
            shopConfig={shopConfig}
            heading="Reserve directly with your preferred"
            accent="artist."
            onBookNow={() => onBookStylist("Any Available Specialist", "")}
          />
        </>
      )}
    </div>
  );
}
