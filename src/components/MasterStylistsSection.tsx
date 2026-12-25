import { motion } from "motion/react";
import { ArrowUpRight, Award, MessageCircle } from "lucide-react";
import { Language, ShopConfig, StylistProfile } from "../types";
import { buildWhatsAppUrl } from "../utils/format";
import { SalonImage } from "./SalonImage";

interface MasterStylistsSectionProps {
  language: Language;
  shopConfig: ShopConfig;
  stylists: StylistProfile[];
  onBookStylist: (stylistValue: string, recommendedServiceId: string) => void;
}

export function MasterStylistsSection({
  language,
  shopConfig,
  stylists,
  onBookStylist,
}: MasterStylistsSectionProps) {
  const isHi = language === "hinglish";

  return (
    <section
      id="stylists"
      className="relative py-12 lg:py-16 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              {isHi ? "03. Senior Hair Artists" : "03. Master Stylists"}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
              {isHi ? (
                <>
                  Mumbra ke sabse{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    anubhavi
                  </span>{" "}
                  hair artists.
                </>
              ) : (
                <>
                  Meet the{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    masters
                  </span>{" "}
                  behind every look.
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#A9A49A] leading-relaxed mt-3 max-w-xl">
              {isHi
                ? "Precision cuts, sharp fades, balayage colour aur bridal artistry — seedha apni pasand ke senior artist ke saath slot book karein."
                : "Senior specialists trusted across Mumbra for architectural cuts, razor fades, hand-painted color, and private bridal artistry."}
            </p>
          </div>

          <p className="text-xs font-mono text-[#A9A49A] tabular-nums shrink-0">
            {isHi ? "100% Consultation Before Styling" : "Consultation Included · Zero Rush"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stylists.map((stylist, idx) => {
            const displayName = stylist.isOwner ? shopConfig.ownerStylist : stylist.name;
            const resolvedStylistOption = stylist.isOwner
              ? `${shopConfig.ownerStylist} (Founder & Master Stylist)`
              : stylist.bookingStylistValue;

            const waText = isHi
              ? `Hello ${shopConfig.name}, mujhe ${displayName} (${stylist.role.hinglish}) ke saath appointment slot book karna hai.`
              : `Hello ${shopConfig.name}, I would like to book an appointment with ${displayName} (${stylist.role.en}).`;

            return (
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                key={stylist.id}
                className="group rounded-3xl glass-card overflow-hidden flex flex-col hover:border-[#DFBA73]/40 transition-colors"
              >
                {/* Portrait with Clean Experience Tag Overlay */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#121215]">
                  <SalonImage
                    src={stylist.image}
                    alt={stylist.imageAlt}
                    fallbackTitle={displayName}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/20 to-transparent"
                  />

                  {/* Experience Tag */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0A0D]/85 border border-[#DFBA73]/35 text-[11px] font-mono font-medium text-[#F0D8A3] tabular-nums">
                    <Award className="w-3.5 h-3.5 text-[#DFBA73]" />
                    <span>{stylist.experienceTag[language]}</span>
                  </div>

                  {/* Name & Role seated cleanly over bottom scrim */}
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#F6F3EC] leading-tight">
                      {displayName}
                    </h3>
                    <p className="text-xs font-medium text-[#DFBA73] mt-1">
                      {stylist.role[language]}
                    </p>
                  </div>
                </div>

                {/* Details, Specialization Badges & Direct Booking */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
                  <p className="text-sm text-[#B5AFA5] leading-relaxed flex-1">
                    {stylist.bio[language]}
                  </p>

                  {/* Specialization Badges */}
                  <div className="flex flex-wrap gap-2">
                    {stylist.specializations[language].map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] border border-white/[0.1] text-[#EDE9E0] whitespace-nowrap"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p className="text-[11px] font-mono text-[#7E7A72] tabular-nums">
                    {stylist.availabilityNote[language]}
                  </p>

                  <div className="flex items-center gap-2.5 pt-3 border-t border-white/[0.07]">
                    <button
                      type="button"
                      onClick={() =>
                        onBookStylist(resolvedStylistOption, stylist.recommendedServiceId)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                    >
                      {isHi ? `${displayName.split(" ")[0]} se Book` : `Book ${displayName.split(" ")[0]}`}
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
  );
}
