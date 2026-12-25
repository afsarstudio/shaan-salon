import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  BookingSelection,
  ComboPackage,
  Language,
  ServiceItem,
  ShopConfig,
} from "../types";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatINR,
  isValidIndianPhone,
} from "../utils/format";
import { SalonImage } from "./SalonImage";

// ---------------------------------------------------------------------------
// 1. Heritage & Studio Story (Home)
// ---------------------------------------------------------------------------
export function HeritageStorySection({
  shopConfig,
  heroImage,
  bridalImage,
  onNavigateStylists,
  onNavigateVisit,
}: {
  shopConfig: ShopConfig;
  heroImage: string;
  bridalImage: string;
  onNavigateStylists: () => void;
  onNavigateVisit: () => void;
}) {
  const milestones = [
    { value: "2014", label: "Founded in Thane District" },
    { value: "140+", label: "Nikah Brides Styled Yearly" },
    { value: "100%", label: "Sealed Authentic Formulas" },
    { value: "0", label: "Hidden Checkout Charges" },
  ];

  return (
    <section className="py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Copy Left */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                Our Mumbra Story
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                South Mumbai craft, brought home to{" "}
                <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                  Amrut Nagar
                </span>
                .
              </h2>
              <p className="text-sm sm:text-base text-[#B5AFA5] leading-relaxed mt-5">
                {shopConfig.name} was built with one clear promise: residents of Mumbra, Kausa, and Shilphata should never have to travel two hours across Mumbai traffic for a clean fade, ammonia-free balayage, or a calm, private bridal suite.
              </p>
              <p className="text-sm sm:text-base text-[#A9A49A] leading-relaxed mt-4">
                Led by {shopConfig.ownerStylist}, every chair runs on consultation-first honesty—checking your hair porosity, face structure, and daily routine before touching a scissor or mixing color. We pair multi-stage filtered soft water with sealed pro formulations so results stay glossy long after monsoon humidity hits.
              </p>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/[0.08]">
                {milestones.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono text-2xl sm:text-3xl font-medium text-[#F0D8A3] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs text-[#A9A49A] mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-7">
                <button
                  type="button"
                  onClick={onNavigateStylists}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                >
                  Meet Our Master Stylists
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNavigateVisit}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors whitespace-nowrap"
                >
                  Directions & Studio Hours
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Asymmetric Dual Media Composition Right */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch min-h-[380px]">
            <div className="col-span-7 rounded-3xl overflow-hidden border border-white/[0.08] bg-[#101013] relative">
              <SalonImage
                src={heroImage}
                alt={`${shopConfig.name} obsidian salon interior in Mumbra`}
                fallbackTitle={shopConfig.name}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-[11px] font-mono text-[#F0D8A3] tabular-nums">
                  Ground Floor · Kausa Corridor
                </p>
                <p className="text-sm font-medium text-[#F6F3EC] mt-0.5">
                  Obsidian Main Lounge & Wash Bar
                </p>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 rounded-3xl overflow-hidden border border-white/[0.08] bg-[#101013] relative min-h-[210px]">
                <SalonImage
                  src={bridalImage}
                  alt="Private royal bridal styling room in Mumbra"
                  fallbackTitle="Private Bridal Suite"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-transparent to-transparent"
                />
                <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium text-[#F6F3EC]">
                  Private Bridal Suite
                </p>
              </div>

              <div className="rounded-3xl glass-card p-5 flex flex-col justify-between gap-3">
                <p className="text-[11px] font-medium text-[#DFBA73]">
                  Walk-In & Online Slots
                </p>
                <p className="text-xs text-[#D6D1C7] leading-relaxed">
                  Open all 7 days with filtered soft-water basins, prayer-friendly pauses, and dedicated parking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Curated Lookbook Bento Grid (Home)
// ---------------------------------------------------------------------------
export function SignatureLookbookSection({
  services,
  language,
  onBookService,
  onNavigateServices,
}: {
  services: ServiceItem[];
  language: Language;
  onBookService: (sel: BookingSelection) => void;
  onNavigateServices: () => void;
}) {
  const picks = [
    {
      service: services.find((s) => s.id === "bridal-hd-makeup") ?? services[0],
      label: "Signature Nikah Look",
      note: "12-hour waterproof HD base & royal draping",
      span: "lg:col-span-6 lg:row-span-2 min-h-[380px] lg:min-h-[480px]",
    },
    {
      service: services.find((s) => s.id === "honey-balayage") ?? services[1],
      label: "Warm Indian Undertone",
      note: "Ammonia-free caramel dimension with Olaplex care",
      span: "lg:col-span-6 min-h-[230px]",
    },
    {
      service: services.find((s) => s.id === "mens-fade-beard") ?? services[2],
      label: "Razor Precision",
      note: "Zero-gap taper fade & hot-towel beard line-up",
      span: "lg:col-span-3 min-h-[230px]",
    },
    {
      service: services.find((s) => s.id === "keratin-gloss") ?? services[3],
      label: "Monsoon-Safe Shine",
      note: "Formaldehyde-free humidity frizz shield",
      span: "lg:col-span-3 min-h-[230px]",
    },
  ];

  return (
    <section className="py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              Signature Lookbook
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
              Most requested{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                transformations
              </span>{" "}
              in Mumbra.
            </h2>
          </div>

          <button
            type="button"
            onClick={onNavigateServices}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors whitespace-nowrap self-start md:self-end"
          >
            View Complete Menu & Rate Card
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {picks.map(({ service, label, note, span }) => (
            <article
              key={service.id}
              className={`group relative rounded-3xl overflow-hidden border border-white/[0.08] hover:border-[#DFBA73]/45 bg-[#101013] flex flex-col justify-end p-6 transition-colors ${span}`}
            >
              <SalonImage
                src={service.image}
                alt={service.imageAlt}
                fallbackTitle={service.name[language]}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/55 to-transparent"
              />
              <div className="relative z-10 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#F0D8A3]">
                  <span>{label}</span>
                  <span className="font-mono tabular-nums font-semibold">
                    {formatINR(service.price)}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F6F3EC] leading-snug">
                  {service.name[language]}
                </h3>
                <p className="text-xs text-[#C7C1B6] max-w-md">{note}</p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onBookService({
                        id: service.id,
                        title: service.name[language],
                        price: service.price,
                        durationLabel: `${service.durationMins} mins`,
                        kind: "service",
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors"
                  >
                    Book This Look
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. Interactive Quick Service Finder (Home)
// ---------------------------------------------------------------------------
export function HairGoalFinderSection({
  services,
  packages,
  language,
  onBookSelection,
  onOpenAi,
}: {
  services: ServiceItem[];
  packages: ComboPackage[];
  language: Language;
  onBookSelection: (sel: BookingSelection) => void;
  onOpenAi: () => void;
}) {
  const [audience, setAudience] = useState<"women" | "men" | "bridal">("women");
  const [goal, setGoal] = useState<"frizz" | "color" | "cut" | "event">("frizz");

  const getRecommendation = (): {
    title: string;
    reason: string;
    price: number;
    durationLabel: string;
    id: string;
    kind: "service" | "package";
    tag: string;
  } => {
    if (audience === "bridal") {
      if (goal === "event") {
        const pkg = packages.find((p) => p.id === "royal-bridal-suite") ?? packages[0];
        return {
          id: pkg.id,
          title: pkg.title[language],
          reason: "Includes pre-bridal hydra facial, full prep, engagement hair trial, and waterproof wedding-day HD glam inside our private suite.",
          price: pkg.offerPrice,
          durationLabel: pkg.durationLabel,
          kind: "package",
          tag: "Complete Bridal Suite",
        };
      }
      const svc = services.find((s) => s.id === "bridal-hd-makeup") ?? services[4];
      return {
        id: svc.id,
        title: svc.name[language],
        reason: "Designed for long Nikah and Walima functions under warm stage lights with zero flashback and private family seating.",
        price: svc.price,
        durationLabel: `${svc.durationMins} mins`,
        kind: "service",
        tag: "Event-Day Glam",
      };
    }

    if (audience === "men") {
      if (goal === "event") {
        const pkg = packages.find((p) => p.id === "groom-makeover-combo") ?? packages[1];
        return {
          id: pkg.id,
          title: pkg.title[language],
          reason: "Sharp skin fade, hot-towel beard sculpting, gold glow facial, de-tan, and relaxing wash for wedding or reception photos.",
          price: pkg.offerPrice,
          durationLabel: pkg.durationLabel,
          kind: "package",
          tag: "Groom Special",
        };
      }
      if (goal === "color" || goal === "frizz") {
        const svc = services.find((s) => s.id === "detan-hydra-groom") ?? services[5];
        return {
          id: svc.id,
          title: svc.name[language],
          reason: "Removes stubborn sun tan and dullness in 45 minutes—perfect for an instant fresh look before weekend plans or functions.",
          price: svc.price,
          durationLabel: `${svc.durationMins} mins`,
          kind: "service",
          tag: "Quick Skin Reset",
        };
      }
      const svc = services.find((s) => s.id === "mens-fade-beard") ?? services[2];
      return {
        id: svc.id,
        title: svc.name[language],
        reason: "Our most rebooked Mumbra grooming slot—razor-clean taper or skin fade paired with symmetrical beard line-up.",
        price: svc.price,
        durationLabel: `${svc.durationMins} mins`,
        kind: "service",
        tag: "Mumbra Bestseller",
      };
    }

    // Women
    if (goal === "frizz") {
      const svc = services.find((s) => s.id === "keratin-gloss") ?? services[3];
      return {
        id: svc.id,
        title: svc.name[language],
        reason: "Formaldehyde-free humidity shield formulated to keep wavy and frizzy hair glossy and smooth through Mumbai weather.",
        price: svc.price,
        durationLabel: `${svc.durationMins} mins`,
        kind: "service",
        tag: "Humidity Protection",
      };
    }
    if (goal === "color") {
      const svc = services.find((s) => s.id === "honey-balayage") ?? services[1];
      return {
        id: svc.id,
        title: svc.name[language],
        reason: "Hand-painted espresso-to-caramel dimension matched to Indian skin tones with bond protection built in.",
        price: svc.price,
        durationLabel: `${svc.durationMins} mins`,
        kind: "service",
        tag: "Signature Color",
      };
    }
    if (goal === "event") {
      const pkg = packages.find((p) => p.id === "mumbra-signature-combo") ?? packages[2];
      return {
        id: pkg.id,
        title: pkg.title[language],
        reason: "Fresh cut, express frizz control, deep argan steam spa, and mirror-shine blowout at a genuine combo rate.",
        price: pkg.offerPrice,
        durationLabel: pkg.durationLabel,
        kind: "package",
        tag: "Best Value Combo",
      };
    }
    const svc = services.find((s) => s.id === "precision-cut-women") ?? services[0];
    return {
      id: svc.id,
      title: svc.name[language],
      reason: "Face-framing layers or crisp bob tailored to your bone structure with soft-water wash and smooth round-brush finish.",
      price: svc.price,
      durationLabel: `${svc.durationMins} mins`,
      kind: "service",
      tag: "Signature Cut",
    };
  };

  const rec = getRecommendation();

  return (
    <section className="py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl glass-card p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                Quick Match Finder
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                Not sure what to{" "}
                <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                  book first
                </span>
                ?
              </h2>
              <p className="text-sm text-[#A9A49A] mt-2">
                Select who it is for and your main goal—we will match the ideal service or package from our live Mumbra menu.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-[#8F8A80] mb-2">1. Who is booking?</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "women", label: "Women" },
                      { id: "men", label: "Men" },
                      { id: "bridal", label: "Bridal / Wedding" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAudience(opt.id)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        audience === opt.id
                          ? "gold-btn font-semibold"
                          : "bg-white/[0.05] text-[#D6D1C7] border border-white/10 hover:border-[#DFBA73]/40"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-[#8F8A80] mb-2">2. Main priority?</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "frizz", label: "Frizz & Repair" },
                      { id: "color", label: "Color & Glow" },
                      { id: "cut", label: "Fresh Cut / Fade" },
                      { id: "event", label: "Wedding / Combo" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        goal === opt.id
                          ? "gold-btn font-semibold"
                          : "bg-white/[0.05] text-[#D6D1C7] border border-white/10 hover:border-[#DFBA73]/40"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#0C0C0F] border border-[#DFBA73]/28 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs mb-4">
                <span className="inline-flex items-center gap-1.5 text-[#DFBA73] font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  {rec.tag}
                </span>
                <span className="font-mono text-[#A9A49A] tabular-nums">
                  {rec.durationLabel}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F6F3EC]">
                {rec.title}
              </h3>
              <p className="text-sm text-[#B5AFA5] leading-relaxed mt-3">
                {rec.reason}
              </p>
              <p className="font-mono text-2xl font-medium text-[#F0D8A3] mt-5 tabular-nums">
                {formatINR(rec.price)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-5 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() =>
                  onBookSelection({
                    id: rec.id,
                    title: rec.title,
                    price: rec.price,
                    durationLabel: rec.durationLabel,
                    kind: rec.kind,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
              >
                Book Recommended Match
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full text-xs font-medium border border-white/15 text-[#EDE9E0] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
              >
                Ask AI Stylist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Current Mumbra Privileges & Offers Strip (Home & Packages)
// ---------------------------------------------------------------------------
export function SeasonalOffersSection({
  shopConfig,
}: {
  shopConfig: ShopConfig;
}) {
  const offers = [
    {
      kicker: "Mon – Thu · 10 AM – 2 PM",
      title: "Midweek Calm Privilege",
      highlight: "Complimentary Argan Steam Spa",
      detail:
        "Book any hair color, keratin, or hair botox treatment during weekday mornings and receive a deep nourishing steam ritual on the house.",
      waText: `Hello ${shopConfig.name}, I would like to claim the Midweek Calm Privilege (complimentary steam spa) for a morning slot.`,
    },
    {
      kicker: "Wedding & Nikah Season",
      title: "Bridal Trial Guarantee",
      highlight: "Free Look & Dupatta Trial",
      detail:
        "Lock your Royal Nikah & Bridal Package 3+ weeks ahead to unlock a dedicated pre-event hair, jewelry pinning, and shade-matching trial with Zoya Shaikh.",
      waText: `Hello ${shopConfig.name}, I would like to inquire about the Bridal Trial Guarantee for my upcoming wedding date.`,
    },
    {
      kicker: "First Visit Welcome",
      title: "Men’s Executive Upgrade",
      highlight: "Free Charcoal Express Cleanse",
      detail:
        "First-time male guests booking a Taper Fade & Beard Sculpt receive a refreshing hot-towel charcoal cleanse during the same chair visit.",
      waText: `Hello ${shopConfig.name}, I am a first-time guest and would like to book the Men's Executive Upgrade.`,
    },
  ];

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-9">
          <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
            In-Salon Privileges
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
            Thoughtful extras for{" "}
            <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
              Mumbra guests
            </span>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="rounded-3xl glass-surface p-6 sm:p-7 flex flex-col justify-between gap-6 border border-white/[0.08] hover:border-[#DFBA73]/40 transition-colors"
            >
              <div>
                <p className="text-xs text-[#DFBA73] font-medium mb-3">
                  {offer.kicker}
                </p>
                <h3 className="font-display text-xl font-medium text-[#F6F3EC]">
                  {offer.title}
                </h3>
                <p className="font-mono text-xs text-[#F0D8A3] mt-1.5">
                  {offer.highlight}
                </p>
                <p className="text-sm text-[#A9A49A] leading-relaxed mt-3">
                  {offer.detail}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(shopConfig.whatsappNumber, offer.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors pt-4 border-t border-white/[0.07]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Claim on WhatsApp
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Tabbed Post-Care & Maintenance Guide (Services)
// ---------------------------------------------------------------------------
const AFTERCARE_TABS = [
  {
    id: "keratin",
    label: "Keratin & Botox",
    first72: [
      "Keep hair completely dry and open—avoid tight rubber bands or claw clips for the first 48 hours.",
      "Sleep on a smooth satin or silk pillowcase to prevent kinks around the nape and crown.",
      "Avoid tying hair tightly during workouts or sudden Mumbai rain showers.",
    ],
    weekly: [
      "Switch strictly to a sulfate-free, sodium-chloride-free shampoo and lightweight mask.",
      "Apply two drops of argan heat protectant before any blow-dry or flat iron touch-up.",
      "Book an express hydration spa every 6–8 weeks to extend glossy softness past 4 months.",
    ],
    avoid:
      "Avoid chlorinated swimming pools without a protective serum barrier and steer clear of anti-dandruff shampoos containing harsh sulfates.",
  },
  {
    id: "color",
    label: "Balayage & Color",
    first72: [
      "Wait at least 48 hours before your first wash so color pigments seal cleanly inside the cuticle.",
      "Use cool or lukewarm water only—hot water opens cuticles and accelerates brassiness.",
      "Skip heavy coconut or mustard oil soaks right after fresh ammonia-free toning.",
    ],
    weekly: [
      "Alternate with a color-safe bond mask once a week to keep caramel tones luminous.",
      "Protect ends with UV leave-in serum during sunny commutes around Mumbra and Thane.",
      "Schedule a quick gloss toning refresh around week 10 instead of re-bleaching lengths.",
    ],
    avoid:
      "Avoid high-heat straighteners above 180°C directly over highlighted strands without thermal spray.",
  },
  {
    id: "bridal",
    label: "Bridal Skin Prep",
    first72: [
      "Pause strong retinol, glycolic peels, or new un-tested home masks 10 days before the event.",
      "Hydrate deeply with 2.5–3 litres of water daily and gentle fragrance-free moisturizer.",
      "Finish facial threading and upper-lip grooming at least 48 hours before HD makeup.",
    ],
    weekly: [
      "Wear broad-spectrum SPF 50 every morning so de-tan results hold through outdoor errands.",
      "Use silk lip balm overnight before Nikah day for smooth matte-satin lipstick wear.",
      "Carry blotting papers—never heavy loose powder—for fresh camera-ready touch-ups.",
    ],
    avoid:
      "Avoid experimenting with bleach, harsh scrubs, or unfamiliar salons in the final week before your Nikah.",
  },
  {
    id: "mens",
    label: "Fade & Beard Care",
    first72: [
      "Rinse face with cool water after shaving to calm pores and keep cheek lines crisp.",
      "Massage 3 drops of lightweight beard oil into damp whiskers after showering.",
      "Brush beard downward with a soft boar-bristle brush to train symmetry.",
    ],
    weekly: [
      "Exfoliate beneath the beard once weekly to prevent trapped dust and ingrown hairs.",
      "Book a 20-minute Express Beard Line-Up at day 10 to keep your fade sharp between haircuts.",
      "Use matte clay or sea-salt mist instead of sticky heavy gels that trap sweat in humidity.",
    ],
    avoid:
      "Avoid scrubbing freshly razor-lined cheeks with alcohol-heavy colognes or rough dry towels.",
  },
] as const;

export function PostCareGuideSection() {
  const [activeId, setActiveId] = useState<(typeof AFTERCARE_TABS)[number]["id"]>("keratin");
  const current = AFTERCARE_TABS.find((t) => t.id === activeId) ?? AFTERCARE_TABS[0];

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              Mumbai Weather Aftercare
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
              Make your finish{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                last longer
              </span>
              .
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1.5 rounded-full glass-surface overflow-x-auto custom-scrollbar max-w-full self-start lg:self-end">
            {AFTERCARE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  activeId === tab.id
                    ? "gold-btn font-semibold"
                    : "text-[#B5AFA5] hover:text-[#F6F3EC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="rounded-3xl glass-card p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#DFBA73] mb-4">
                First 48–72 Hours
              </p>
              <ul className="space-y-3 text-sm text-[#EDE9E0] leading-relaxed">
                {current.first72.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#DFBA73] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 lg:pl-6 lg:border-l border-white/[0.08]">
              <p className="text-xs font-medium text-[#DFBA73] mb-4">
                Weekly Maintenance
              </p>
              <ul className="space-y-3 text-sm text-[#B5AFA5] leading-relaxed">
                {current.weekly.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#DFBA73]/80 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 lg:pl-6 lg:border-l border-white/[0.08] flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#F0D8A3] mb-2">
                  What to Avoid
                </p>
                <p className="text-xs text-[#A9A49A] leading-relaxed">
                  {current.avoid}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. Bridal Sanctuary & Add-On Upgrades (Packages)
// ---------------------------------------------------------------------------
const BRIDAL_UPGRADES = [
  { name: "Airbrush Bridal Base Upgrade", price: 3500, note: "Ultra-lightweight silicon-based micro mist for 16-hr wear" },
  { name: "Family / Sister Party Makeup", price: 3999, note: "Soft glam HD finish, hair curling/updo & lashes per guest" },
  { name: "Saree / Heavy Lehenga Draping", price: 799, note: "Steam-pressed crisp pleats pinned for zero-slip dancing" },
  { name: "Pre-Wedding Couple Hair Gloss", price: 2999, note: "Protective shine glaze & blowout for engagement shoots" },
];

export function BridalAddonsSection({
  shopConfig,
  onBookUpgrade,
}: {
  shopConfig: ShopConfig;
  onBookUpgrade: (sel: BookingSelection) => void;
}) {
  const venueWa = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, I would like an estimate for bridal / family makeup at our venue in Mumbra or Thane.`
  );

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                Private Suite Upgrades
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                Tailor your bridal or{" "}
                <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                  Nikah day
                </span>
                .
              </h2>
              <p className="text-sm text-[#A9A49A] leading-relaxed mt-3.5">
                Every bridal package takes place inside our enclosed room with warm balanced mirror lights, privacy drapes, refreshments, and space for one companion. Add any family upgrade below.
              </p>
            </div>

            <div className="rounded-3xl glass-surface p-6 space-y-3">
              <p className="text-xs font-medium text-[#F0D8A3]">
                On-Venue Bridal Travel Available
              </p>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                Prefer getting ready at your home or banquet hall across Mumbra, Kausa, Shilphata, Kalwa, or Thane? Our artists bring studio lighting and full HD kits directly to you.
              </p>
              <a
                href={venueWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBA73] hover:text-[#F0D8A3] transition-colors pt-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Request Venue Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {BRIDAL_UPGRADES.map((u) => (
              <div
                key={u.name}
                className="py-5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-medium text-[#F6F3EC]">
                    {u.name}
                  </h3>
                  <p className="text-xs text-[#A9A49A] mt-1 leading-relaxed">
                    {u.note}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-sm font-semibold text-[#F0D8A3] tabular-nums">
                    +{formatINR(u.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onBookUpgrade({
                        id: u.name.toLowerCase().replace(/\s+/g, "-"),
                        title: u.name,
                        price: u.price,
                        durationLabel: "Package Add-On",
                        kind: "package",
                      })
                    }
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DFBA73]/40 text-[#F0D8A3] hover:bg-[#DFBA73] hover:text-[#080809] transition-colors whitespace-nowrap"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. Stylist Certifications & Craft Training (Stylists)
// ---------------------------------------------------------------------------
export function StylistCredentialsSection() {
  const credentials = [
    {
      year: "Pro Color",
      title: "L'Oréal Professionnel Color Keys",
      detail: "Mastery in warm Indian undertones, grey blending, and low-bleach balayage placement.",
    },
    {
      year: "Bond Care",
      title: "Olaplex Structural Repair Certified",
      detail: "Scientific disulfide-bond protection applied during every lightening and keratin service.",
    },
    {
      year: "Geometric Cuts",
      title: "Precision Architecture & Taper Diploma",
      detail: "Clean sectioning for low-maintenance layers, bobs, and razor-sharp skin fades.",
    },
    {
      year: "Bridal Suite",
      title: "Waterproof HD & Airbrush Artistry",
      detail: "Humidity-tested Nikah and Walima finishes engineered for warm photography lighting.",
    },
  ];

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-9">
          <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
            Training & Mastery
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
            Certified technique across{" "}
            <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
              every specialty
            </span>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {credentials.map((cred) => (
            <article
              key={cred.title}
              className="rounded-3xl glass-surface p-6 flex flex-col gap-3"
            >
              <p className="font-mono text-xs text-[#DFBA73]">{cred.year}</p>
              <h3 className="font-display text-lg font-medium text-[#F6F3EC] leading-snug">
                {cred.title}
              </h3>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                {cred.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 8. Instant Callback & Inquiry Form (Visit Page)
// ---------------------------------------------------------------------------
export function CallbackInquirySection({
  shopConfig,
}: {
  shopConfig: ShopConfig;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General Hair & Cut Slot");
  const [timeWindow, setTimeWindow] = useState("Evening (5 PM – 9 PM)");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const waUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, my name is ${name || "a guest"} (${phone}). I requested a callback regarding "${topic}" around ${timeWindow}.`
  );

  return (
    <section className="py-12 lg:py-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl glass-card p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
              Direct Callback Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
              Request a quick{" "}
              <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                call back
              </span>
              .
            </h2>
            <p className="text-sm text-[#A9A49A] leading-relaxed mt-3.5">
              Questions about bridal dates, family group quotes, parking, or hair safety? Leave your number and our Mumbra front desk will call you inside your chosen window.
            </p>
            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col gap-2 text-xs text-[#D6D1C7]">
              <a
                href={buildTelUrl(shopConfig.phone)}
                className="inline-flex items-center gap-2 font-mono text-sm text-[#F0D8A3] hover:text-[#F6F3EC] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {shopConfig.phone}
              </a>
              <p className="text-[#8F8A80]">
                Typical reply within 15 minutes during salon hours.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-3xl bg-[#0D0D10] border border-[#DFBA73]/35 p-8 space-y-4">
                <p className="text-xs font-mono text-[#DFBA73]">
                  Callback Request Noted
                </p>
                <h3 className="font-display text-2xl font-medium text-[#F6F3EC]">
                  Thank you, {name}.
                </h3>
                <p className="text-sm text-[#B5AFA5] leading-relaxed">
                  Our Mumbra desk will reach out on{" "}
                  <span className="font-mono text-[#F6F3EC] tabular-nums">{phone}</span>{" "}
                  regarding <strong>{topic}</strong> during <strong>{timeWindow}</strong>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold gold-btn"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Instantly on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                    }}
                    className="px-4 py-2.5 rounded-full text-xs text-[#A9A49A] hover:text-[#F6F3EC] transition-colors"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs text-[#A9A49A] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ayesha Shaikh"
                    className="w-full px-4 py-3 rounded-2xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A9A49A] mb-1.5">
                    10-Digit Mobile Number
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9820123456"
                    className="w-full px-4 py-3 rounded-2xl text-sm font-mono bg-black/50 border border-white/12 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none transition-colors tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A9A49A] mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl text-sm bg-[#0E0E11] border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none transition-colors"
                  >
                    <option>General Hair & Cut Slot</option>
                    <option>Balayage / Keratin / Hair Botox</option>
                    <option>Bridal or Nikah Package Trial</option>
                    <option>Groom Makeover & Fades</option>
                    <option>Family Group / Venue Quote</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A9A49A] mb-1.5">
                    Preferred Call Time
                  </label>
                  <select
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl text-sm bg-[#0E0E11] border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none transition-colors"
                  >
                    <option>Morning (10 AM – 1 PM)</option>
                    <option>Afternoon (1 PM – 5 PM)</option>
                    <option>Evening (5 PM – 9 PM)</option>
                  </select>
                </div>
                {error && (
                  <p className="sm:col-span-2 text-xs text-red-300">{error}</p>
                )}
                <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                  >
                    Request Callback
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#8F8A80]">
                    Zero spam · Used only for your inquiry
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
