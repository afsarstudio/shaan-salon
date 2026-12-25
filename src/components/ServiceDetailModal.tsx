import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Check, Clock, MessageCircle, X } from "lucide-react";
import { Language, ServiceItem, ShopConfig } from "../types";
import { CATEGORY_LABELS } from "../data/salonData";
import { buildWhatsAppUrl, formatINR } from "../utils/format";
import { SalonImage } from "./SalonImage";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  language: Language;
  shopConfig: ShopConfig;
  onClose: () => void;
  onBook: (service: ServiceItem) => void;
}

const SERVICE_EXTRA_SPECS: Record<
  string,
  {
    bestFor: string;
    productsUsed: string;
    steps: string[];
    longevity: string;
  }
> = {
  "precision-cut-women": {
    bestFor: "All hair textures seeking shape, movement & easy daily blow-dry styling",
    productsUsed: "Sulfate-free cleanse, lightweight thermal mist & Dyson low-heat finish",
    steps: [
      "Bone-structure & neckline consultation",
      "Soft-water wash with relaxing scalp massage",
      "Precision wet & dry detailing layers",
      "Round-brush blowout & mirror check",
    ],
    longevity: "6 – 10 weeks before next trim",
  },
  "honey-balayage": {
    bestFor: "Medium to deep Indian skin tones wanting sunlit warmth without harsh roots",
    productsUsed: "L'Oréal Professionnel ammonia-free color + Olaplex bond care",
    steps: [
      "Skin-undertone & strand elasticity test",
      "Freehand dimensional painting with bond shield",
      "Custom honey-caramel gloss toning bath",
      "Thermal blowout & shine serum lock",
    ],
    longevity: "4 – 6 months effortless grow-out",
  },
  "mens-fade-beard": {
    bestFor: "Sharp daily executive styling, college looks, or weekend family events",
    productsUsed: "Disposable German steel blade, steaming towel & botanical beard oil",
    steps: [
      "Crown shape & hairline proportion check",
      "Graduated skin or taper fade blending",
      "Hot-towel softening & razor beard line-up",
      "Matte styling finish & cooling aftershave",
    ],
    longevity: "2 – 3 weeks crisp edge retention",
  },
  "keratin-gloss": {
    bestFor: "Thick, wavy, or frizzy hair fighting Mumbai coastal humidity",
    productsUsed: "Formaldehyde-free Schwarzkopf smoothing keratin infusion",
    steps: [
      "Clarifying soft-water prep wash",
      "Even keratin protein infusion section by section",
      "Controlled heat sealing for mirror shine",
      "Aftercare briefing & sulfate-free plan",
    ],
    longevity: "3 – 5 months smooth control",
  },
  "bridal-hd-makeup": {
    bestFor: "Nikah, Walima, Engagement & reception brides inside a private suite",
    productsUsed: "MAC HD waterproof base, luxury mink lashes & long-wear mist",
    steps: [
      "Hydrating skin prep & color-correcting prime",
      "Seamless waterproof HD base & soft contouring",
      "Bridal hairstyle, jewelry & dupatta pinning",
      "Final stage-lighting check & touch-up guide",
    ],
    longevity: "12 – 14 hours sweat-proof wear",
  },
  "detan-hydra-groom": {
    bestFor: "Sun-exposed, tired, or dull skin before functions and weddings",
    productsUsed: "Activated charcoal detox mask, enzymatic tan lift & soothing gel",
    steps: [
      "Steam pore opening & charcoal deep cleanse",
      "Targeted forehead, cheek & neck de-tan pack",
      "Tension-melting head & shoulder massage",
      "Matte SPF hydration finish",
    ],
    longevity: "Instant visible glow for 2 – 3 weeks",
  },
  "global-color-touchup": {
    bestFor: "Even espresso, mocha, burgundy tones or 100% grey coverage",
    productsUsed: "L'Oréal INOA ammonia-free oil-delivery color system",
    steps: [
      "Shade swatch check under natural daylight",
      "Gentle root-to-tip satin saturation",
      "Color-locking cool rinse & lipid mask",
      "Sleek blow-dry finish",
    ],
    longevity: "6 – 8 weeks rich shine",
  },
  "hair-botox-repair": {
    bestFor: "Dry, brittle, bleached, or heat-damaged hair needing bounce restored",
    productsUsed: "Amino acid, collagen & deep protein repair concentrate",
    steps: [
      "Gentle detox shampoo for porous strands",
      "Warm-steam collagen & amino infusion",
      "Nourishing cuticle seal & gentle blow-dry",
      "Soft natural volume preservation check",
    ],
    longevity: "2.5 – 4 months soft repair",
  },
};

export function ServiceDetailModal({
  service,
  language,
  shopConfig,
  onClose,
  onBook,
}: ServiceDetailModalProps) {
  const extra = service ? SERVICE_EXTRA_SPECS[service.id] : undefined;

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-3xl bg-[#0D0D10] border border-white/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/75 border border-white/15 flex items-center justify-center text-[#F6F3EC] hover:border-[#DFBA73] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-[#121216]">
              <SalonImage
                src={service.image}
                alt={service.imageAlt}
                fallbackTitle={service.name[language]}
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0D0D10]/30"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#DFBA73] mb-2">
                  <span>{CATEGORY_LABELS[service.category][language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#A9A49A] tabular-nums">
                    <Clock className="w-3 h-3" />
                    {service.durationMins} mins
                  </span>
                </div>

                <h2
                  id="service-detail-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#F6F3EC] leading-tight"
                >
                  {service.name[language]}
                </h2>

                <p className="font-mono text-2xl font-medium text-[#F0D8A3] mt-2 tabular-nums">
                  {formatINR(service.price)}
                </p>

                <p className="text-sm text-[#B5AFA5] leading-relaxed mt-3">
                  {service.description[language]}
                </p>

                {extra && (
                  <div className="mt-5 pt-5 border-t border-white/[0.08] space-y-4">
                    <div>
                      <p className="text-[11px] font-medium text-[#DFBA73] mb-1">
                        Best Suited For
                      </p>
                      <p className="text-xs text-[#D6D1C7] leading-relaxed">
                        {extra.bestFor}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-[#DFBA73] mb-2">
                        Step-by-Step Ritual
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#EDE9E0]">
                        {extra.steps.map((st) => (
                          <li key={st} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#DFBA73] shrink-0 mt-0.5" />
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/[0.07] text-xs">
                      <div>
                        <p className="text-[#8F8A80]">Formulas Used</p>
                        <p className="text-[#D6D1C7] mt-0.5 leading-relaxed">
                          {extra.productsUsed}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#8F8A80]">Typical Stay</p>
                        <p className="font-mono text-[#F0D8A3] mt-0.5 tabular-nums">
                          {extra.longevity}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => onBook(service)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                >
                  Book This Service
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    shopConfig.whatsappNumber,
                    `Hello ${shopConfig.name}, I would like to ask about "${service.name.en}" (${formatINR(service.price)}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-medium border border-white/15 text-[#F6F3EC] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFBA73]" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
