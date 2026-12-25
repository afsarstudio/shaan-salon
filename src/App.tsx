import { useState, useEffect, useMemo, lazy, Suspense } from "react";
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
  MASTER_STYLISTS,
  TESTIMONIALS,
  UI_COPY,
} from "./data/salonData";
import {
  BRIDAL_TIMELINE,
  GENERAL_FAQS,
  PACKAGE_FAQS,
  SERVICE_ADDONS,
} from "./data/salonDetailsData";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatINR,
  readStorage,
  writeStorage,
} from "./utils/format";
import { SalonImage } from "./components/SalonImage";
import { AiConsultantSection } from "./components/AiConsultantSection";
import { MasterStylistsSection } from "./components/MasterStylistsSection";
import { VisitMumbraSection } from "./components/VisitMumbraSection";
import {
  BookingInvitationBand,
  FaqAccordionSection,
  PartnerBrandsSection,
  SalonProcessSection,
  StudioStandardsSection,
} from "./components/SalonDetailBlocks";
import {
  BridalAddonsSection,
  HairGoalFinderSection,
  HeritageStorySection,
  PostCareGuideSection,
  SeasonalOffersSection,
  SignatureLookbookSection,
} from "./components/SalonRichSections";
import { ServiceDetailModal } from "./components/ServiceDetailModal";

const BookingModal = lazy(() =>
  import("./components/BookingModal").then((m) => ({ default: m.BookingModal }))
);
const DemoCustomizerDrawer = lazy(() =>
  import("./components/DemoCustomizerDrawer").then((m) => ({ default: m.DemoCustomizerDrawer }))
);

type PageRoute = "home" | "services" | "packages" | "stylists" | "ai-stylist" | "visit";

const VALID_ROUTES: PageRoute[] = [
  "home",
  "services",
  "packages",
  "stylists",
  "ai-stylist",
  "visit",
];

function getRouteFromHash(): PageRoute {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  if (VALID_ROUTES.includes(raw as PageRoute)) return raw as PageRoute;
  return "home";
}

const STORAGE_KEYS = {
  shop: "shaan_mumbra_shop_v1",
  servicePrices: "shaan_mumbra_svc_prices_v1",
  packagePrices: "shaan_mumbra_pkg_prices_v1",
  bookings: "shaan_mumbra_bookings_v1",
};

const CATEGORIES: ServiceCategory[] = ["all", "hair", "color", "mens", "bridal"];

export default function App() {
  const language: Language = "en";
  const [activePage, setActivePage] = useState<PageRoute>("home");
  const [shopConfig, setShopConfig] = useState<ShopConfig>(DEFAULT_SHOP_CONFIG);
  const [servicePrices, setServicePrices] = useState<Record<string, number>>({});
  const [packagePrices, setPackagePrices] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<DemoBooking[]>(INITIAL_DEMO_BOOKINGS);
  const [hydrated, setHydrated] = useState(false);

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSelection, setBookingSelection] = useState<BookingSelection | null>(null);
  const [bookingStylistName, setBookingStylistName] = useState<string | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Always start cleanly at the Home page top and sync with hash navigation
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      const initialRoute = getRouteFromHash();
      setActivePage(initialRoute);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setShopConfig({ ...DEFAULT_SHOP_CONFIG, ...readStorage<Partial<ShopConfig>>(STORAGE_KEYS.shop, {}) });
    setServicePrices(readStorage<Record<string, number>>(STORAGE_KEYS.servicePrices, {}));
    setPackagePrices(readStorage<Record<string, number>>(STORAGE_KEYS.packagePrices, {}));
    const savedBookings = readStorage<DemoBooking[]>(STORAGE_KEYS.bookings, INITIAL_DEMO_BOOKINGS);
    if (Array.isArray(savedBookings)) setBookings(savedBookings);
    setHydrated(true);

    const onHashChange = () => {
      setActivePage(getRouteFromHash());
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const navigateTo = (route: PageRoute) => {
    setIsMobileMenuOpen(false);
    setActivePage(route);
    if (typeof window !== "undefined") {
      const targetHash = route === "home" ? "#home" : `#${route}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, "", targetHash);
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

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

  const openBooking = (
    selection: BookingSelection | null = null,
    stylistName: string | null = null
  ) => {
    setBookingSelection(selection);
    setBookingStylistName(stylistName);
    setIsMobileMenuOpen(false);
    setIsBookingOpen(true);
  };

  const handleBookStylist = (stylistValue: string, recommendedServiceId: string) => {
    const svc = services.find((s) => s.id === recommendedServiceId);
    if (svc) {
      openBooking(
        {
          id: svc.id,
          title: svc.name[language],
          price: svc.price,
          durationLabel: `${svc.durationMins} mins`,
          kind: "service",
        },
        stylistValue
      );
    } else {
      openBooking(null, stylistValue);
    }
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
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, I would like to book an appointment at your Mumbra salon.`
  );

  // Strict 5-link top navigation (clicking Brand Wordmark navigates to Home)
  const navItems: { route: PageRoute; label: string }[] = [
    { route: "services", label: "Services" },
    { route: "packages", label: "Packages" },
    { route: "stylists", label: "Stylists" },
    { route: "ai-stylist", label: "AI Stylist" },
    { route: "visit", label: "Visit" },
  ];

  const homeExploreCards: {
    route: PageRoute;
    kicker: string;
    title: string;
    description: string;
    meta: string;
  }[] = [
    {
      route: "services",
      kicker: "01. Menu",
      title: "Hair, Color & Grooming",
      description: "Precision cuts, honey balayage, keratin gloss, fades, facials, and express add-ons.",
      meta: `From ₹599`,
    },
    {
      route: "packages",
      kicker: "02. Collections",
      title: "Bridal, Groom & Combos",
      description: "Complete Nikah suites, groom makeovers, prep timelines, and value bundles.",
      meta: `${packages.length} Packages`,
    },
    {
      route: "stylists",
      kicker: "03. Artists",
      title: "Master Stylists",
      description: "Meet our senior hair directors, fade specialists, and bridal color leads.",
      meta: `${MASTER_STYLISTS.length} Experts`,
    },
    {
      route: "ai-stylist",
      kicker: "04. Desk",
      title: "AI Style Consultant",
      description: "Instant cut, shade, and treatment advice matched to our Mumbra menu.",
      meta: "Free Advice",
    },
  ];

  const isHeaderOpaque = activePage !== "home" || isScrolled;

  return (
    <div className="min-h-screen bg-[#060607] text-[#F6F3EC] flex flex-col pb-20 md:pb-0">
      {/* Strict 3-Zone Floating Glass Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isHeaderOpaque
            ? "bg-[#060607]/88 backdrop-blur-xl border-b border-white/[0.08]"
            : "bg-gradient-to-b from-[#060607]/75 to-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-18 px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark → Home */}
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F6F3EC] whitespace-nowrap shrink-0 hover:text-[#F0D8A3] transition-colors"
          >
            {shopConfig.name}
          </button>

          {/* Zone 2: 5 Dedicated Page Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activePage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-[#F0D8A3] font-medium"
                      : "text-[#D6D1C7]/80 hover:text-[#F6F3EC]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#DFBA73]"
                    />
                  )}
                </button>
              );
            })}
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-3 top-20 z-30 rounded-3xl bg-[#101013]/96 backdrop-blur-xl border border-white/10 px-6 py-5 shadow-2xl"
          >
            <nav className="flex flex-col divide-y divide-white/[0.06]">
              {(
                [{ route: "home" as PageRoute, label: "Home" }, ...navItems]
              ).map((item) => {
                const isActive = activePage === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigateTo(item.route)}
                    className={`py-3.5 text-left text-sm transition-colors flex items-center justify-between ${
                      isActive ? "text-[#F0D8A3] font-medium" : "text-[#F1EDE4]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => openBooking(null)}
                className="w-full px-5 py-2.5 rounded-full text-xs font-semibold gold-btn whitespace-nowrap"
              >
                {copy.nav.bookNow}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Page Content */}
      <main id="top" className="flex-1">
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {/* Full-Bleed Cinematic Hero */}
              <section className="relative min-h-[90svh] flex flex-col justify-end overflow-hidden pt-28 pb-8 lg:pb-12">
                <div className="absolute inset-0">
                  <SalonImage
                    src={HERO_IMAGE}
                    alt={`${shopConfig.name} ultra-luxury obsidian and gold interior in Mumbra, Mumbai`}
                    fallbackTitle={shopConfig.name}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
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
                    <p className="text-xs sm:text-sm text-[#F0D8A3] tracking-wide font-medium mb-5">
                      {copy.hero.kicker}
                    </p>

                    <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F6F3EC] text-balance">
                      Crafted for Mumbra. Styled with{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em] font-medium">
                        timeless
                      </span>{" "}
                      luxury.
                    </h1>

                    <p className="text-base sm:text-lg text-[#D6D1C7]/90 leading-relaxed mt-6 max-w-xl">
                      {copy.hero.subheadline}
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-9">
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
                        className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-medium bg-black/55 border border-white/15 text-[#F6F3EC] hover:bg-white/[0.12] hover:border-[#DFBA73]/50 transition-all whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#DFBA73]" />
                        {copy.hero.secondaryCta}
                      </a>
                    </div>
                  </div>

                  {/* Proof Dock */}
                  <div className="mt-14 lg:mt-16 rounded-3xl glass-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
                    {copy.hero.stats.map((stat) => (
                      <div key={stat.label} className="px-6 py-5 flex flex-col">
                        <p className="font-mono text-xl sm:text-2xl font-medium text-[#F0D8A3] tabular-nums">
                          {stat.value}
                        </p>
                        <p className="text-xs text-[#B5AFA5] mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quick Explore Dedicated Pages */}
              <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                  <div className="flex items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                        Explore the Salon
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC]">
                        Choose a{" "}
                        <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                          dedicated
                        </span>{" "}
                        experience.
                      </h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {homeExploreCards.map((card) => (
                      <button
                        key={card.route}
                        type="button"
                        onClick={() => navigateTo(card.route)}
                        className="group text-left rounded-3xl glass-card p-6 flex flex-col justify-between min-h-[200px] hover:border-[#DFBA73]/45 hover:bg-white/[0.04] transition-all"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#DFBA73] mb-4">
                            <span>{card.kicker}</span>
                            <span className="font-mono text-[#A9A49A] tabular-nums">
                              {card.meta}
                            </span>
                          </div>
                          <h3 className="font-display text-xl font-medium text-[#F6F3EC] group-hover:text-[#F0D8A3] transition-colors">
                            {card.title}
                          </h3>
                          <p className="text-sm text-[#A9A49A] leading-relaxed mt-2">
                            {card.description}
                          </p>
                        </div>
                        <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3]">
                          <span>Open Page</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Our Mumbra Heritage Story */}
              <HeritageStorySection
                shopConfig={shopConfig}
                heroImage={HERO_IMAGE}
                bridalImage={packages[0].image}
                onNavigateStylists={() => navigateTo("stylists")}
                onNavigateVisit={() => navigateTo("visit")}
              />

              {/* Signature Lookbook Bento Grid */}
              <SignatureLookbookSection
                services={services}
                language={language}
                onBookService={(sel) => openBooking(sel)}
                onNavigateServices={() => navigateTo("services")}
              />

              {/* Quick Hair & Grooming Match Finder */}
              <HairGoalFinderSection
                services={services}
                packages={packages}
                language={language}
                onBookSelection={(sel) => openBooking(sel)}
                onOpenAi={() => navigateTo("ai-stylist")}
              />

              {/* Current Mumbra Privileges */}
              <SeasonalOffersSection shopConfig={shopConfig} />

              {/* Partner Brands & Pro Formulations */}
              <PartnerBrandsSection />

              {/* 4-Step Studio Ritual */}
              <SalonProcessSection />

              {/* Studio Standards */}
              <StudioStandardsSection />

              {/* Local Mumbra Client Reviews */}
              <section className="py-12 lg:py-16 border-t border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
                    <div className="max-w-xl">
                      <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                        Client Voices
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08] text-balance">
                        Loved across Kausa &{" "}
                        <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                          Amrut Nagar
                        </span>
                        .
                      </h2>
                    </div>
                    <p className="text-xs font-mono text-[#A9A49A] tabular-nums">
                      4.9 / 5 Average · 1,800+ Verified Mumbra Visits
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((rev) => (
                      <article
                        key={rev.id}
                        className="rounded-3xl glass-surface p-7 flex flex-col justify-between"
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
                          <p className="font-display text-sm font-semibold text-[#F6F3EC]">
                            {rev.name}
                          </p>
                          <p className="text-xs text-[#A9A49A] mt-0.5">
                            {rev.area} · {rev.serviceTag[language]}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <BookingInvitationBand
                shopConfig={shopConfig}
                onBookNow={() => openBooking(null)}
              />
            </motion.div>
          )}

          {activePage === "services" && (
            <motion.section
              key="page-services"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 min-h-[82svh]"
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                      {copy.services.kicker}
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                      Curated services built for Mumbai{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                        weather
                      </span>
                      .
                    </h1>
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
                    {filteredServices.map((svc) => {
                      const waText = `Hello ${shopConfig.name}, I would like to book "${svc.name.en}" (${formatINR(svc.price)}).`;

                      return (
                        <article
                          key={svc.id}
                          className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-[#111114] border border-white/[0.08] hover:border-[#DFBA73]/45 transition-colors duration-200 flex flex-col justify-end"
                        >
                          <SalonImage
                            src={svc.image}
                            alt={svc.imageAlt}
                            fallbackTitle={svc.name[language]}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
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
                              <h2 className="font-display text-lg font-medium text-[#F6F3EC] leading-snug tracking-tight">
                                <button
                                  type="button"
                                  onClick={() => setSelectedService(svc)}
                                  className="text-left hover:text-[#F0D8A3] transition-colors"
                                >
                                  {svc.name[language]}
                                </button>
                              </h2>
                              <p className="text-xs text-[#C7C1B6] leading-relaxed mt-1.5 line-clamp-2">
                                {svc.description[language]}
                              </p>
                              <button
                                type="button"
                                onClick={() => setSelectedService(svc)}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#F0D8A3]/90 hover:text-[#F0D8A3] underline underline-offset-4 transition-colors"
                              >
                                View ritual & products
                              </button>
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
                                className="w-10 h-10 rounded-full bg-black/70 border border-white/15 hover:border-[#DFBA73] flex items-center justify-center text-[#DFBA73] transition-colors shrink-0"
                              >
                                <MessageCircle className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {/* Complete Express & Add-On Rate Ledger */}
                <div className="mt-16 pt-12 border-t border-white/[0.08]">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                        Express & Add-On Rate Card
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC]">
                        Quick finishing{" "}
                        <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                          services
                        </span>
                        .
                      </h2>
                    </div>
                    <p className="text-xs text-[#A9A49A] max-w-sm">
                      Transparent flat pricing. Pair any add-on with your main appointment or walk in directly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0 border-t border-white/[0.08]">
                    {SERVICE_ADDONS.map((addon) => (
                      <div
                        key={addon.id}
                        className="py-5 border-b border-white/[0.08] flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] text-[#DFBA73] mb-1">
                            <span>{addon.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[#8F8A80] tabular-nums">
                              {addon.durationMins} mins
                            </span>
                          </div>
                          <h3 className="font-display text-base font-medium text-[#F6F3EC]">
                            {addon.name}
                          </h3>
                          <p className="text-xs text-[#A9A49A] mt-0.5 leading-relaxed">
                            {addon.note}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-sm font-semibold text-[#F0D8A3] tabular-nums">
                            {formatINR(addon.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              openBooking({
                                id: addon.id,
                                title: addon.name,
                                price: addon.price,
                                durationLabel: `${addon.durationMins} mins`,
                                kind: "service",
                              })
                            }
                            className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DFBA73]/40 text-[#F0D8A3] hover:bg-[#DFBA73] hover:text-[#080809] transition-colors whitespace-nowrap"
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <PostCareGuideSection />
                <StudioStandardsSection
                  kicker="Service Promise"
                  heading="Built on clean tools &"
                  accent="authentic formulas"
                />
                <PartnerBrandsSection />
                <FaqAccordionSection
                  kicker="Menu Questions"
                  title="Pricing, hair length &"
                  accentWord="prep FAQs"
                  items={GENERAL_FAQS}
                  actionLabel="Ask our AI Stylist instead"
                  onAction={() => navigateTo("ai-stylist")}
                />
              </div>
            </motion.section>
          )}

          {activePage === "packages" && (
            <motion.section
              key="page-packages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 min-h-[82svh]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 w-[820px] h-[340px] rounded-full gold-glow-bg opacity-55"
              />
              <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
                <div className="max-w-2xl mb-10">
                  <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                    {copy.packages.kicker}
                  </p>
                  <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                    Bridal, groom & festive{" "}
                    <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                      collections
                    </span>
                    .
                  </h1>
                  <p className="text-base text-[#A9A49A] leading-relaxed mt-4">
                    {copy.packages.subtitle}
                  </p>
                </div>

                {/* Flagship Image-Backed Spotlight Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {flagshipPackages.map((pkg) => {
                    const savings = Math.max(0, pkg.originalPrice - pkg.offerPrice);
                    const waPkgText = `Hello ${shopConfig.name}, I am interested in the "${pkg.title.en}" package (${formatINR(pkg.offerPrice)}). Please share availability.`;

                    return (
                      <article
                        key={pkg.id}
                        className="group relative rounded-3xl overflow-hidden border border-[#DFBA73]/28 bg-[#0E0E11] min-h-[460px] flex flex-col justify-between p-7 sm:p-9"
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
                          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-tight">
                            {pkg.title[language]}
                          </h2>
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
                              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-medium bg-white/[0.08] border border-white/15 text-[#F6F3EC] hover:border-[#DFBA73]/50 transition-colors whitespace-nowrap"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-[#DFBA73]" />
                              {copy.packages.waBtn}
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Secondary Combo Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {comboPackages.map((pkg) => {
                    const savings = Math.max(0, pkg.originalPrice - pkg.offerPrice);
                    const waPkgText = `Hello ${shopConfig.name}, I would like to book the "${pkg.title.en}" combo (${formatINR(pkg.offerPrice)}).`;

                    return (
                      <article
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
                            <h2 className="font-display text-2xl font-medium text-[#F6F3EC] tracking-tight">
                              {pkg.title[language]}
                            </h2>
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
                      </article>
                    );
                  })}
                </div>

                {/* Bridal Preparation Countdown Timeline */}
                <div className="mt-16 pt-12 border-t border-white/[0.08]">
                  <div className="max-w-2xl mb-10">
                    <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                      Bridal Prep Roadmap
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                      Your countdown to a{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                        flawless
                      </span>{" "}
                      Nikah day.
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {BRIDAL_TIMELINE.map((phase) => (
                      <article
                        key={phase.phase}
                        className="rounded-3xl glass-surface p-6 flex flex-col gap-4"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-[#F0D8A3] tabular-nums">
                            {phase.phase}
                          </span>
                          <span className="text-[#8F8A80]">{phase.timing}</span>
                        </div>
                        <h3 className="font-display text-lg font-medium text-[#F6F3EC] leading-snug">
                          {phase.title}
                        </h3>
                        <ul className="space-y-2.5 text-xs text-[#B5AFA5] leading-relaxed pt-3 border-t border-white/[0.07]">
                          {phase.tasks.map((task) => (
                            <li key={task} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#DFBA73] shrink-0 mt-0.5" />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Package Comparison Ledger */}
                <div className="mt-16 pt-12 border-t border-white/[0.08]">
                  <div className="max-w-2xl mb-8">
                    <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                      At a Glance
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC]">
                      Compare every{" "}
                      <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                        collection
                      </span>
                      .
                    </h2>
                  </div>

                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full min-w-[700px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/[0.12] text-xs font-medium text-[#DFBA73]">
                          <th className="py-4 pr-6">Package</th>
                          <th className="py-4 px-5">Ideal For</th>
                          <th className="py-4 px-5">Duration</th>
                          <th className="py-4 px-5 text-right">Savings</th>
                          <th className="py-4 pl-5 text-right">Offer Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.07] text-sm">
                        {packages.map((pkg) => {
                          const saved = Math.max(0, pkg.originalPrice - pkg.offerPrice);
                          return (
                            <tr key={pkg.id} className="hover:bg-white/[0.02] transition-colors">
                              <td className="py-4 pr-6 font-display font-medium text-[#F6F3EC]">
                                {pkg.title[language]}
                              </td>
                              <td className="py-4 px-5 text-[#A9A49A]">
                                {pkg.audience[language]}
                              </td>
                              <td className="py-4 px-5 text-xs font-mono text-[#B5AFA5] tabular-nums">
                                {pkg.durationLabel}
                              </td>
                              <td className="py-4 px-5 text-right font-mono text-xs text-[#DFBA73] tabular-nums">
                                {formatINR(saved)}
                              </td>
                              <td className="py-4 pl-5 text-right font-mono font-semibold text-[#F0D8A3] tabular-nums">
                                {formatINR(pkg.offerPrice)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <BridalAddonsSection
                  shopConfig={shopConfig}
                  onBookUpgrade={(sel) => openBooking(sel)}
                />
                <SeasonalOffersSection shopConfig={shopConfig} />
                <FaqAccordionSection
                  kicker="Package Questions"
                  title="Bridal trials, group quotes &"
                  accentWord="booking info"
                  items={PACKAGE_FAQS}
                />
                <BookingInvitationBand
                  shopConfig={shopConfig}
                  heading="Planning a family wedding or"
                  accent="Mehndi group?"
                  subtitle="Message us on WhatsApp with your event date and guest count for tailored bridal, bridesmaid, and groom party rates in Mumbra."
                  onBookNow={() => openBooking(null)}
                />
              </div>
            </motion.section>
          )}

          {activePage === "stylists" && (
            <motion.div
              key="page-stylists"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MasterStylistsSection
                language={language}
                shopConfig={shopConfig}
                stylists={MASTER_STYLISTS}
                onBookStylist={handleBookStylist}
                standalone
              />
            </motion.div>
          )}

          {activePage === "ai-stylist" && (
            <motion.div
              key="page-ai-stylist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <AiConsultantSection
                language={language}
                shopConfig={shopConfig}
                services={services}
                packages={packages}
                onBookSelection={(sel) => openBooking(sel)}
                standalone
              />
            </motion.div>
          )}

          {activePage === "visit" && (
            <motion.div
              key="page-visit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <VisitMumbraSection language={language} shopConfig={shopConfig} standalone />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Luxury 4-Column Footer */}
      <footer className="border-t border-white/[0.08] py-14 mt-auto bg-[#050506]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/[0.07]">
            {/* Brand & Address */}
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => navigateTo("home")}
                className="font-display text-xl font-semibold text-[#F6F3EC] hover:text-[#F0D8A3] transition-colors"
              >
                {shopConfig.name}
              </button>
              <p className="text-xs text-[#A9A49A] leading-relaxed mt-3 max-w-xs">
                {copy.footer.tagline}
              </p>
              <p className="text-xs text-[#8F8A80] leading-relaxed mt-4">
                {shopConfig.addressLine1}
                <br />
                {shopConfig.addressLine2}
                <br />
                {shopConfig.cityLabel}
              </p>
            </div>

            {/* Pages */}
            <div className="lg:col-span-2">
              <p className="text-xs font-medium text-[#DFBA73] mb-4">Pages</p>
              <ul className="space-y-2.5 text-xs text-[#A9A49A]">
                {([{ route: "home" as PageRoute, label: "Home" }, ...navItems]).map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.route)}
                      className={`transition-colors ${
                        activePage === item.route
                          ? "text-[#F0D8A3] font-medium"
                          : "hover:text-[#F6F3EC]"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Signature Services */}
            <div className="lg:col-span-3">
              <p className="text-xs font-medium text-[#DFBA73] mb-4">
                Popular Services
              </p>
              <ul className="space-y-2.5 text-xs text-[#A9A49A]">
                {services.slice(0, 5).map((svc) => (
                  <li key={svc.id}>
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
                      className="hover:text-[#F6F3EC] transition-colors flex items-center justify-between gap-3 w-full max-w-[230px]"
                    >
                      <span className="truncate">{svc.name[language]}</span>
                      <span className="font-mono text-[#D6D1C7]/75 tabular-nums shrink-0">
                        {formatINR(svc.price)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Controls */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <p className="text-xs font-medium text-[#DFBA73] mb-1">
                Direct Desk
              </p>
              <a
                href={buildTelUrl(shopConfig.phone)}
                className="font-mono text-sm text-[#F6F3EC] hover:text-[#DFBA73] transition-colors tabular-nums"
              >
                {shopConfig.phone}
              </a>
              <p className="text-xs text-[#A9A49A] tabular-nums">
                {shopConfig.hours}
              </p>
              <p className="text-xs text-[#8F8A80]">
                {shopConfig.instagramHandle}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsCustomizerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFBA73]/35 bg-[#DFBA73]/10 text-xs text-[#F0D8A3] hover:bg-[#DFBA73]/20 transition-colors whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {copy.footer.customizeBtn}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#76726A]">
            <p>
              © {new Date().getFullYear()} {shopConfig.name} · {shopConfig.cityLabel}.{" "}
              {copy.footer.copyright}
            </p>
            <p>UPI · Cards · Cash Accepted · Private Bridal Suite</p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Quick Dock */}
      <div className="md:hidden fixed inset-x-3 bottom-3 z-30 h-13 rounded-full bg-[#121216]/94 backdrop-blur-xl border border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.65)] grid grid-cols-3 p-1 gap-1">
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

      {/* Lazy-loaded 3-Step Booking Modal */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            language={language}
            shopConfig={shopConfig}
            services={services}
            packages={packages}
            initialSelection={bookingSelection}
            initialStylistName={bookingStylistName}
            onBookingCreated={handleBookingCreated}
          />
        </Suspense>
      )}

      {/* Lazy-loaded Live Demo Customizer Drawer */}
      {isCustomizerOpen && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}
      {/* Interactive Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        language={language}
        shopConfig={shopConfig}
        onClose={() => setSelectedService(null)}
        onBook={(svc) => {
          setSelectedService(null);
          openBooking({
            id: svc.id,
            title: svc.name[language],
            price: svc.price,
            durationLabel: `${svc.durationMins} mins`,
            kind: "service",
          });
        }}
      />
    </div>
  );
}
