import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  MessageCircle,
  Phone,
  ArrowUpRight,
  Check,
  Star,
  SlidersHorizontal,
  Calendar,
} from "lucide-react";
import {
  BookingSelection,
  BookingStatus,
  ComboPackage,
  DemoBooking,
  Language,
  ServiceCategory,
  ServiceItem,
  ShopConfig,
} from "./types";
import {
  CATEGORY_LABELS,
  DEFAULT_PACKAGES,
  DEFAULT_SERVICES,
  DEFAULT_SHOP_CONFIG,
  HERO_IMAGE,
  INITIAL_DEMO_BOOKINGS,
  TESTIMONIALS,
  UI_COPY,
} from "./data/salonData";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatINR,
  readStorage,
  writeStorage,
} from "./utils/format";
import { SalonImage } from "./components/SalonImage";
import { BookingModal } from "./components/BookingModal";
import { AiConsultantSection } from "./components/AiConsultantSection";
import { VisitMumbraSection } from "./components/VisitMumbraSection";
import { DemoCustomizerDrawer } from "./components/DemoCustomizerDrawer";

const STORAGE_KEYS = {
  lang: "shaan_mumbra_lang_v1",
  shop: "shaan_mumbra_shop_v1",
  servicePrices: "shaan_mumbra_svc_prices_v1",
  packagePrices: "shaan_mumbra_pkg_prices_v1",
  bookings: "shaan_mumbra_bookings_v1",
};

const CATEGORIES: ServiceCategory[] = ["all", "hair", "color", "mens", "bridal"];

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [shopConfig, setShopConfig] = useState<ShopConfig>(DEFAULT_SHOP_CONFIG);
  const [servicePrices, setServicePrices] = useState<Record<string, number>>({});
  const [packagePrices, setPackagePrices] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<DemoBooking[]>(INITIAL_DEMO_BOOKINGS);
  const [hydrated, setHydrated] = useState(false);

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSelection, setBookingSelection] = useState<BookingSelection | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const savedLang = readStorage<Language>(STORAGE_KEYS.lang, "en");
    setLanguage(savedLang === "hinglish" ? "hinglish" : "en");
    setShopConfig({ ...DEFAULT_SHOP_CONFIG, ...readStorage<Partial<ShopConfig>>(STORAGE_KEYS.shop, {}) });
    setServicePrices(readStorage<Record<string, number>>(STORAGE_KEYS.servicePrices, {}));
    setPackagePrices(readStorage<Record<string, number>>(STORAGE_KEYS.packagePrices, {}));
    const savedBookings = readStorage<DemoBooking[]>(STORAGE_KEYS.bookings, INITIAL_DEMO_BOOKINGS);
    if (Array.isArray(savedBookings)) setBookings(savedBookings);
    setHydrated(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.lang, language);
  }, [language, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.shop, shopConfig);
  }, [shopConfig, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.servicePrices, servicePrices);
  }, [servicePrices, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.packagePrices, packagePrices);
  }, [packagePrices, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.bookings, bookings);
  }, [bookings, hydrated]);

  const services: ServiceItem[] = useMemo(
    () =>
      DEFAULT_SERVICES.map((svc) => ({
        ...svc,
        price: typeof servicePrices[svc.id] === "number" ? servicePrices[svc.id] : svc.price,
      })),
    [servicePrices]
  );

  const packages: ComboPackage[] = useMemo(
    () =>
      DEFAULT_PACKAGES.map((pkg) => ({
        ...pkg,
        offerPrice:
          typeof packagePrices[pkg.id] === "number" ? packagePrices[pkg.id] : pkg.offerPrice,
      })),
    [packagePrices]
  );

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return services;
    return services.filter((s) => s.category === activeCategory);
  }, [services, activeCategory]);

  const flagshipPackages = useMemo(() => packages.slice(0, 2), [packages]);
  const comboPackages = useMemo(() => packages.slice(2), [packages]);

  const copy = UI_COPY[language];

  const openBooking = (selection: BookingSelection | null = null) => {
    setBookingSelection(selection);
    setIsMobileMenuOpen(false);
    setIsBookingOpen(true);
  };

  const handleBookingCreated = (booking: DemoBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleResetAll = () => {
    setShopConfig(DEFAULT_SHOP_CONFIG);
    setServicePrices({});
    setPackagePrices({});
    setBookings(INITIAL_DEMO_BOOKINGS);
    setLanguage("en");
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    language === "hinglish"
      ? `Hello ${shopConfig.name}, mujhe Mumbra branch me appointment aur price details jaanni hain.`
      : `Hello ${shopConfig.name}, I would like to book an appointment at your Mumbra salon.`
  );

  const navItems = [
    { href: "#services", label: copy.nav.services },
    { href: "#packages", label: copy.nav.packages },
    { href: "#ai-stylist", label: copy.nav.stylist },
    { href: "#reviews", label: copy.nav.reviews },
    { href: "#visit", label: copy.nav.visit },
  ];

  return (
    <div className="min-h-screen bg-[#060607] text-[#F6F3EC] pb-20 md:pb-0">
      {/* Sleek 3-Zone Floating Glass Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#060607]/82 backdrop-blur-xl border-b border-white/[0.08]"
            : "bg-gradient-to-b from-[#060607]/75 to-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-18 px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F6F3EC] whitespace-nowrap shrink-0 hover:text-[#F0D8A3] transition-colors"
          >
            {shopConfig.name}
          </a>

          {/* Zone 2: 5 Concise Single-line Nav Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#D6D1C7]/85 hover:text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking(null)}
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap shrink-0"
            >
              {copy.nav.bookNow}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full bg-white/[0.06] text-[#F6F3EC] hover:text-[#DFBA73] transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-3 top-20 z-30 rounded-3xl bg-[#101013]/95 backdrop-blur-xl border border-white/10 px-6 py-5 shadow-2xl"
          >
            <nav className="flex flex-col divide-y divide-white/[0.06]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3.5 text-sm text-[#F1EDE4] hover:text-[#DFBA73] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 rounded-full bg-black/60 border border-white/10">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    language === "en" ? "gold-btn font-semibold" : "text-[#A9A49A]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("hinglish")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    language === "hinglish" ? "gold-btn font-semibold" : "text-[#A9A49A]"
                  }`}
                >
                  Hinglish
                </button>
              </div>
              <button
                type="button"
                onClick={() => openBooking(null)}
                className="px-5 py-2 rounded-full text-xs font-semibold gold-btn whitespace-nowrap"
              >
                {copy.nav.bookNow}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top">
        {/* Full-Bleed Cinematic Hero */}
        <section className="relative min-h-[90svh] flex flex-col justify-end overflow-hidden pt-28 pb-8 lg:pb-12">
          {/* Edge-to-Edge Backdrop Image with Gentle Settle */}
          <motion.div
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SalonImage
              src={HERO_IMAGE}
              alt={`${shopConfig.name} ultra-luxury obsidian and gold interior in Mumbra, Mumbai`}
              fallbackTitle={shopConfig.name}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Layered Editorial Scrims for Razor-Sharp Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060607]/95 via-[#060607]/68 to-[#060607]/22"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/25 to-[#060607]/45"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl">
              {/* Location + Sliding Bilingual Switch */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center gap-4 mb-6"
              >
                <p className="text-xs sm:text-sm text-[#F0D8A3] tracking-wide font-medium">
                  {copy.hero.kicker}
                </p>
                <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>
                <div
                  className="inline-flex items-center p-0.5 rounded-full bg-black/55 border border-white/15 backdrop-blur-md"
                  role="group"
                  aria-label="Language switch"
                >
                  {(["en", "hinglish"] as const).map((lng) => {
                    const active = language === lng;
                    return (
                      <button
                        key={lng}
                        type="button"
                        onClick={() => setLanguage(lng)}
                        className={`relative px-3.5 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                          active ? "text-[#080809]" : "text-[#D6D1C7] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-lang-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full gold-btn"
                          />
                        )}
                        <span className="relative z-10">{lng === "en" ? "English" : "Hinglish"}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F6F3EC] text-balance"
              >
                {language === "hinglish" ? (
                  <>
                    Mumbra ka sabse{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em] font-medium">
                      luxury
                    </span>{" "}
                    hair & bridal studio.
                  </>
                ) : (
                  <>
                    Crafted for Mumbra. Styled with{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em] font-medium">
                      timeless
                    </span>{" "}
                    luxury.
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-lg text-[#D6D1C7]/90 leading-relaxed mt-6 max-w-xl"
              >
                {copy.hero.subheadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-9"
              >
                <button
                  type="button"
                  onClick={() => openBooking(null)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold gold-btn transition-all whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  {copy.hero.primaryCta}
                </button>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-medium bg-white/[0.08] border border-white/15 backdrop-blur-md text-[#F6F3EC] hover:bg-white/[0.14] hover:border-[#DFBA73]/50 transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFBA73]" />
                  {copy.hero.secondaryCta}
                </a>
              </motion.div>
            </div>

            {/* Frosted Full-Width Proof Dock */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-14 lg:mt-16 rounded-3xl glass-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]"
            >
              {copy.hero.stats.map((stat) => (
                <div key={stat.label} className="px-6 py-5 flex flex-col">
                  <p className="font-mono text-xl sm:text-2xl font-medium text-[#F0D8A3] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#B5AFA5] mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Modern Visual-First Services Grid */}
        <section id="services" className="relative py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-4">
                  {copy.services.kicker}
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                  {language === "hinglish" ? (
                    <>
                      Signature menu for Mumbai{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                        style
                      </span>{" "}
                      & weather.
                    </>
                  ) : (
                    <>
                      Curated services built for Mumbai{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                        weather
                      </span>
                      .
                    </>
                  )}
                </h2>
                <p className="text-base text-[#A9A49A] leading-relaxed mt-4 max-w-xl">
                  {copy.services.subtitle}
                </p>
              </div>

              {/* Sliding Pill Category Filters */}
              <div className="inline-flex items-center gap-1 p-1.5 rounded-full glass-surface overflow-x-auto custom-scrollbar max-w-full self-start lg:self-end">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active ? "text-[#080809]" : "text-[#B5AFA5] hover:text-[#F6F3EC]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="service-filter-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full gold-btn"
                        />
                      )}
                      <span className="relative z-10">{CATEGORY_LABELS[cat][language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredServices.length === 0 ? (
              <div className="py-16 text-center rounded-3xl glass-surface text-sm text-[#A9A49A]">
                {copy.services.emptyState}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredServices.map((svc, idx) => {
                  const waText =
                    language === "hinglish"
                      ? `Hello ${shopConfig.name}, mujhe "${svc.name.hinglish}" (${formatINR(svc.price)}) ke liye slot book karna hai.`
                      : `Hello ${shopConfig.name}, I would like to book "${svc.name.en}" (${formatINR(svc.price)}).`;

                  return (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
                      key={svc.id}
                      className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-[#111114] border border-white/[0.08] hover:border-[#DFBA73]/45 transition-all duration-300 flex flex-col justify-end"
                    >
                      <SalonImage
                        src={svc.image}
                        alt={svc.imageAlt}
                        fallbackTitle={svc.name[language]}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/60 to-transparent"
                      />

                      <div className="relative z-10 p-5 flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#D6D1C7]/85 tabular-nums">
                          <span className="truncate">
                            {CATEGORY_LABELS[svc.category][language]} · {svc.durationMins}m
                          </span>
                          <span className="font-mono text-sm font-semibold text-[#F0D8A3] shrink-0">
                            {formatINR(svc.price)}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-lg font-medium text-[#F6F3EC] leading-snug tracking-tight">
                            {svc.name[language]}
                          </h3>
                          <p className="text-xs text-[#C7C1B6] leading-relaxed mt-1.5 line-clamp-2">
                            {svc.description[language]}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              openBooking({
                                id: svc.id,
                                title: svc.name[language],
                                price: svc.price,
                                durationLabel: `${svc.durationMins} mins`,
                                kind: "service",
                              })
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                          >
                            {copy.services.bookBtn}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={buildWhatsAppUrl(shopConfig.whatsappNumber, waText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp about ${svc.name[language]}`}
                            className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 hover:border-[#DFBA73] flex items-center justify-center text-[#DFBA73] transition-colors shrink-0"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Asymmetric Bridal, Groom & Combo Bento Showcase */}
        <section id="packages" className="relative py-24 lg:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[820px] h-[380px] rounded-full gold-glow-bg blur-3xl opacity-45"
          />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-4">
                {copy.packages.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                {language === "hinglish" ? (
                  <>
                    Bridal, dulha & festive{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                      combos
                    </span>
                    .
                  </>
                ) : (
                  <>
                    Bridal, groom & festive{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                      collections
                    </span>
                    .
                  </>
                )}
              </h2>
              <p className="text-base text-[#A9A49A] leading-relaxed mt-4">
                {copy.packages.subtitle}
              </p>
            </div>

            {/* Flagship Image-Backed Spotlight Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {flagshipPackages.map((pkg, idx) => {
                const savings = Math.max(0, pkg.originalPrice - pkg.offerPrice);
                const waPkgText =
                  language === "hinglish"
                    ? `Hello ${shopConfig.name}, mujhe "${pkg.title.hinglish}" (${formatINR(pkg.offerPrice)}) package ke baare me details aur booking slot chahiye.`
                    : `Hello ${shopConfig.name}, I am interested in the "${pkg.title.en}" package (${formatINR(pkg.offerPrice)}). Please share availability.`;

                return (
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    key={pkg.id}
                    className="group relative rounded-3xl overflow-hidden border border-[#DFBA73]/28 bg-[#0E0E11] min-h-[470px] flex flex-col justify-between p-7 sm:p-9"
                  >
                    <SalonImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fallbackTitle={pkg.title[language]}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] opacity-55"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/80 to-[#060607]/45"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <p className="text-xs font-medium text-[#F0D8A3] tracking-wide">
                        {pkg.audience[language]} · {pkg.durationLabel}
                      </p>
                      {savings > 0 && (
                        <span className="font-mono text-xs font-semibold text-[#F0D8A3] tabular-nums">
                          {copy.packages.saveLabel} {formatINR(savings)}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 mt-16">
                      <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-tight">
                        {pkg.title[language]}
                      </h3>
                      <p className="text-sm text-[#D6D1C7]/85 leading-relaxed mt-2.5 max-w-lg">
                        {pkg.subtitle[language]}
                      </p>

                      <div className="flex items-baseline gap-3 mt-5">
                        <span className="font-mono text-3xl font-medium text-[#F0D8A3] tabular-nums">
                          {formatINR(pkg.offerPrice)}
                        </span>
                        <span className="font-mono text-sm text-[#8F8A80] line-through tabular-nums">
                          {formatINR(pkg.originalPrice)}
                        </span>
                      </div>

                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#EDE9E0]">
                        {pkg.inclusions[language].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#DFBA73] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-7">
                        <button
                          type="button"
                          onClick={() =>
                            openBooking({
                              id: pkg.id,
                              title: pkg.title[language],
                              price: pkg.offerPrice,
                              durationLabel: pkg.durationLabel,
                              kind: "package",
                            })
                          }
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                        >
                          {copy.packages.bookBtn}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={buildWhatsAppUrl(shopConfig.whatsappNumber, waPkgText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-medium bg-white/[0.08] border border-white/15 backdrop-blur-md text-[#F6F3EC] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#DFBA73]" />
                          {copy.packages.waBtn}
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Secondary Sleek Glass Combo Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {comboPackages.map((pkg, idx) => {
                const savings = Math.max(0, pkg.originalPrice - pkg.offerPrice);
                const waPkgText =
                  language === "hinglish"
                    ? `Hello ${shopConfig.name}, mujhe "${pkg.title.hinglish}" (${formatINR(pkg.offerPrice)}) combo book karna hai.`
                    : `Hello ${shopConfig.name}, I would like to book the "${pkg.title.en}" combo (${formatINR(pkg.offerPrice)}).`;

                return (
                  <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    key={pkg.id}
                    className="rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#DFBA73]/35 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs mb-3">
                        <span className="text-[#DFBA73] font-medium">
                          {pkg.audience[language]} · {pkg.durationLabel}
                        </span>
                        {savings > 0 && (
                          <span className="font-mono text-[#F0D8A3] tabular-nums">
                            {copy.packages.saveLabel} {formatINR(savings)}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-medium text-[#F6F3EC] tracking-tight">
                          {pkg.title[language]}
                        </h3>
                        <div className="flex items-baseline gap-2 shrink-0">
                          <span className="font-mono text-2xl font-medium text-[#F0D8A3] tabular-nums">
                            {formatINR(pkg.offerPrice)}
                          </span>
                          <span className="font-mono text-xs text-[#76726A] line-through tabular-nums">
                            {formatINR(pkg.originalPrice)}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-[#A9A49A] leading-relaxed mt-2">
                        {pkg.subtitle[language]}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#EDE9E0]">
                        {pkg.inclusions[language].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#DFBA73] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-5 border-t border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            id: pkg.id,
                            title: pkg.title[language],
                            price: pkg.offerPrice,
                            durationLabel: pkg.durationLabel,
                            kind: "package",
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap"
                      >
                        {copy.packages.bookBtn}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(shopConfig.whatsappNumber, waPkgText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium border border-white/12 text-[#EDE9E0] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#DFBA73]" />
                        {copy.packages.waBtn}
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* AI Hair & Style Consultant */}
        <AiConsultantSection
          language={language}
          shopConfig={shopConfig}
          services={services}
          packages={packages}
          onBookSelection={(sel) => openBooking(sel)}
        />

        {/* Local Mumbra Reviews */}
        <section id="reviews" className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl mb-12">
              <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-4">
                {copy.reviews.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                {language === "hinglish" ? (
                  <>
                    Mumbra ka sabse{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                      bharosemand
                    </span>{" "}
                    salon.
                  </>
                ) : (
                  <>
                    Loved across Kausa &{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                      Amrut Nagar
                    </span>
                    .
                  </>
                )}
              </h2>
              <p className="text-base text-[#A9A49A] leading-relaxed mt-4">
                {copy.reviews.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((rev, idx) => (
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  key={rev.id}
                  className="rounded-3xl glass-surface p-7 flex flex-col justify-between hover:border-white/[0.15] transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-5" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#DFBA73] text-[#DFBA73]" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#F1EDE4] leading-relaxed">
                      “{rev.quote[language]}”
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-white/[0.07]">
                    <p className="font-display text-sm font-semibold text-[#F6F3EC]">{rev.name}</p>
                    <p className="text-xs text-[#A9A49A] mt-0.5">
                      {rev.area} · {rev.serviceTag[language]}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Mumbra Hub */}
        <VisitMumbraSection language={language} shopConfig={shopConfig} />
      </main>

      {/* Clean Modern Footer */}
      <footer className="border-t border-white/[0.08] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-sm">
            <p className="font-display text-xl font-semibold text-[#F6F3EC]">{shopConfig.name}</p>
            <p className="text-xs text-[#A9A49A] leading-relaxed mt-2">{copy.footer.tagline}</p>
            <p className="text-xs text-[#76726A] mt-3">
              © {new Date().getFullYear()} {shopConfig.name} · {shopConfig.cityLabel}.{" "}
              {copy.footer.copyright}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#A9A49A]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#F6F3EC] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFBA73]/35 bg-[#DFBA73]/10 text-[#F0D8A3] hover:bg-[#DFBA73]/20 transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {copy.footer.customizeBtn}
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Quick Dock (< md, compact pill well within 15% cap) */}
      <div className="md:hidden fixed inset-x-3 bottom-3 z-30 h-13 rounded-full bg-[#121216]/92 backdrop-blur-xl border border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.65)] grid grid-cols-3 p-1 gap-1">
        <a
          href={buildTelUrl(shopConfig.phone)}
          className="flex items-center justify-center gap-1.5 rounded-full text-xs font-medium text-[#F1EDE4]"
        >
          <Phone className="w-3.5 h-3.5 text-[#DFBA73]" />
          {copy.mobileBar.call}
        </a>
        <a
          href={generalWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full text-xs font-medium text-[#F1EDE4]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#DFBA73]" />
          {copy.mobileBar.whatsapp}
        </a>
        <button
          type="button"
          onClick={() => openBooking(null)}
          className="flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold gold-btn"
        >
          <Calendar className="w-3.5 h-3.5" />
          {copy.mobileBar.book}
        </button>
      </div>

      {/* 3-Step Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        language={language}
        shopConfig={shopConfig}
        services={services}
        packages={packages}
        initialSelection={bookingSelection}
        onBookingCreated={handleBookingCreated}
      />

      {/* Live Demo Customizer Drawer */}
      <DemoCustomizerDrawer
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        language={language}
        shopConfig={shopConfig}
        onUpdateShopConfig={setShopConfig}
        services={services}
        onUpdateServicePrice={(id, price) =>
          setServicePrices((prev) => ({ ...prev, [id]: price }))
        }
        packages={packages}
        onUpdatePackagePrice={(id, offerPrice) =>
          setPackagePrices((prev) => ({ ...prev, [id]: offerPrice }))
        }
        bookings={bookings}
        onUpdateBookingStatus={handleUpdateBookingStatus}
        onDeleteBooking={handleDeleteBooking}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
