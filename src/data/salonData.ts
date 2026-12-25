import heroSalonImg from "../assets/images/hero_mumbra_salon_1798128889195.jpg";
import balayageImg from "../assets/images/service_balayage_color_1798128891908.jpg";
import mensGroomingImg from "../assets/images/service_mens_grooming_1798128892335.jpg";
import bridalGlamImg from "../assets/images/service_bridal_glam_1798128893482.jpg";
import keratinSpaImg from "../assets/images/service_keratin_spa_1798128892977.jpg";
import precisionCutImg from "../assets/images/service_precision_cut_1798128892319.jpg";
import detanFacialImg from "../assets/images/service_detan_facial_1798129620429.jpg";
import globalColorImg from "../assets/images/service_global_color_1798129622539.jpg";
import hairBotoxImg from "../assets/images/service_hair_botox_1798129619666.jpg";
import royalBridalSuiteImg from "../assets/images/package_royal_bridal_1798129620237.jpg";
import groomLoungeImg from "../assets/images/package_groom_lounge_1798129622081.jpg";
import stylistSamshadImg from "../assets/images/stylist_samshad_director_1798198150563.jpg";
import stylistFarhanImg from "../assets/images/stylist_farhan_grooming_1798198150046.jpg";
import stylistZoyaImg from "../assets/images/stylist_zoya_bridal_1798198149555.jpg";
import {
  ComboPackage,
  DemoBooking,
  Language,
  ServiceCategory,
  ServiceItem,
  ShopConfig,
  StylistProfile,
  TestimonialItem,
} from "../types";

export const HERO_IMAGE = heroSalonImg;

export const DEFAULT_SHOP_CONFIG: ShopConfig = {
  name: "Shaan Unisex Salon",
  ownerStylist: "Samshad Bhai",
  phone: "+91 98201 23456",
  whatsappNumber: "919820123456",
  addressLine1: "Shop 4 & 5, Ground Floor, Amrut Nagar Main Road",
  addressLine2: "Near Kausa Circle, Old Mumbai–Pune Highway, Mumbra",
  landmark: "5 mins from Mumbra Railway Station · Opp. Kausa Talao",
  cityLabel: "Mumbra, Thane (Mumbai) 400612",
  hours: "Open Daily · 10:00 AM – 10:00 PM",
  instagramHandle: "@shaanunisex.mumbra",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Amrut+Nagar+Kausa+Mumbra+Thane+Maharashtra+400612",
};

export const TIME_SLOTS: string[] = [
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "2:00 PM",
  "3:30 PM",
  "5:00 PM",
  "6:30 PM",
  "8:00 PM",
  "9:00 PM",
];

export const STYLISTS: string[] = [
  "Samshad Bhai (Founder & Master Stylist)",
  "Farhan Khan (Fade & Beard Specialist)",
  "Zoya Shaikh (Bridal & Hair Color Lead)",
  "Any Available Specialist",
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "precision-cut-women",
    category: "hair",
    name: {
      en: "Precision Haircut & Blowout",
      hinglish: "Precision Haircut & Blowout",
    },
    description: {
      en: "Face-framing layers, blunt bobs, or feather cuts shaped to your bone structure with luxury wash and smooth finish.",
      hinglish: "Aapke face shape ke hisab se custom layers, blunt bob ya feather cut, luxury hair wash aur smooth blow-dry ke saath.",
    },
    price: 899,
    durationMins: 45,
    stylistNote: { en: "Signature cut", hinglish: "Signature cut" },
    image: precisionCutImg,
    imageAlt: "Master stylist performing a precision haircut with brushed gold shears",
    featured: true,
  },
  {
    id: "honey-balayage",
    category: "color",
    name: {
      en: "Honey Caramel Balayage",
      hinglish: "Honey Caramel Balayage",
    },
    description: {
      en: "Hand-painted espresso-to-caramel dimension blended for Indian skin tones using ammonia-free salon color.",
      hinglish: "Indian skin tone ke hisab se smooth dark-to-caramel hand-painted colour, ammonia-free glossy finish ke saath.",
    },
    price: 4499,
    durationMins: 165,
    stylistNote: { en: "Includes Olaplex bond care", hinglish: "Bond protection included" },
    image: balayageImg,
    imageAlt: "Woman with glossy dark to honey caramel balayage waves",
    featured: true,
  },
  {
    id: "mens-fade-beard",
    category: "mens",
    name: {
      en: "Taper Fade & Beard Sculpt",
      hinglish: "Taper Fade & Beard Sculpt",
    },
    description: {
      en: "Razor-sharp skin or taper fade, hot-towel beard line-up, nourishing beard oil, and crisp styling finish.",
      hinglish: "Sharp taper ya skin fade haircut, hot-towel beard setting, clean razor line aur beard serum finishing.",
    },
    price: 599,
    durationMins: 40,
    stylistNote: { en: "Most booked in Mumbra", hinglish: "Mumbra bestseller" },
    image: mensGroomingImg,
    imageAlt: "Indian man with a sharp taper fade haircut and sculpted beard in luxury lounge",
    featured: true,
  },
  {
    id: "keratin-gloss",
    category: "color",
    name: {
      en: "Keratin Smoothening & Spa",
      hinglish: "Keratin Smoothening & Spa",
    },
    description: {
      en: "Frizz-control keratin infusion built for Mumbai humidity, delivering silky mirror-shine hair that lasts months.",
      hinglish: "Mumbai ki humidity ke liye perfect frizz-free keratin treatment, mahino tak silky aur mirror-shine baal.",
    },
    price: 3999,
    durationMins: 150,
    stylistNote: { en: "Formaldehyde-free formula", hinglish: "Humidity-safe formula" },
    image: keratinSpaImg,
    imageAlt: "Close-up of ultra-smooth mirror-shine dark hair after keratin treatment",
    featured: true,
  },
  {
    id: "bridal-hd-makeup",
    category: "bridal",
    name: {
      en: "Signature Bridal HD Makeup",
      hinglish: "Signature Bridal HD Makeup",
    },
    description: {
      en: "Long-wear waterproof HD glam, intricate hair updo, dupatta draping, jewelry setting, and luxury lash styling.",
      hinglish: "Waterproof long-lasting HD bridal makeup, royal hairstyle, dupatta draping, jewelry setting aur eyelashes.",
    },
    price: 11999,
    durationMins: 180,
    stylistNote: { en: "Private bridal suite", hinglish: "Private bridal suite" },
    image: bridalGlamImg,
    imageAlt: "Indian bride wearing maroon velvet with luminous soft-glam makeup and gold jewelry",
    featured: true,
  },
  {
    id: "detan-hydra-groom",
    category: "mens",
    name: {
      en: "Men's De-Tan & Express Facial",
      hinglish: "Men's De-Tan & Glow Facial",
    },
    description: {
      en: "Deep pore charcoal cleanse, sun-tan removal mask, relaxing head & shoulder massage, and matte hydration.",
      hinglish: "Dhoop ka tan hataye, deep charcoal cleanup, relaxing head-shoulder massage aur fresh glowing skin.",
    },
    price: 799,
    durationMins: 45,
    stylistNote: { en: "Instant festive refresh", hinglish: "Instant fresh glow" },
    image: detanFacialImg,
    imageAlt: "Man relaxing with a steaming hot towel and charcoal spa facial treatment",
  },
  {
    id: "global-color-touchup",
    category: "color",
    name: {
      en: "Global Hair Color & Gloss",
      hinglish: "Global Hair Color & Gloss",
    },
    description: {
      en: "Rich even root-to-tip coverage in espresso, mocha, burgundy, or ash tones paired with a protective gloss rinse.",
      hinglish: "Root se tip tak rich even colour — mocha, burgundy ya dark brown shade, shine gloss ke saath.",
    },
    price: 2799,
    durationMins: 110,
    stylistNote: { en: "100% grey coverage", hinglish: "Full grey coverage" },
    image: globalColorImg,
    imageAlt: "Indian woman with rich glossy mocha mahogany global hair color waves",
  },
  {
    id: "hair-botox-repair",
    category: "hair",
    name: {
      en: "Hair Botox Deep Repair",
      hinglish: "Hair Botox Deep Repair",
    },
    description: {
      en: "Intensive collagen and protein therapy that revives dry, bleached, or heat-damaged hair without heavy straightening.",
      hinglish: "Dry, damaged ya colour-treated baalon ke liye deep protein repair — soft, bouncy aur healthy feel.",
    },
    price: 4299,
    durationMins: 135,
    stylistNote: { en: "Restores natural bounce", hinglish: "Natural bounce intact" },
    image: hairBotoxImg,
    imageAlt: "Thick healthy dark hair gently brushed during a warm steam hair botox spa ritual",
  },
];

export const DEFAULT_PACKAGES: ComboPackage[] = [
  {
    id: "royal-bridal-suite",
    audience: { en: "Bridal Suite", hinglish: "Bridal Special" },
    title: {
      en: "Royal Nikah & Bridal Package",
      hinglish: "Royal Nikah & Bridal Package",
    },
    subtitle: {
      en: "Complete pre-bridal skin prep plus wedding-day HD glam in a private suite.",
      hinglish: "Shaadi se pehle poori skin & hair prep aur wedding day par private suite me HD bridal look.",
    },
    originalPrice: 22500,
    offerPrice: 15999,
    durationLabel: "2 Sessions · Full Prep + Event Day",
    inclusions: {
      en: [
        "Airbrush or Waterproof HD Bridal Makeup",
        "Royal Hairstyle, Dupatta & Jewelry Setting",
        "Pre-Bridal Hydra Facial & De-Tan Ritual",
        "Full Body Waxing, Manicure & Pedicure",
        "Complimentary Engagement Hair Trial",
      ],
      hinglish: [
        "Airbrush ya Waterproof HD Bridal Makeup",
        "Royal Hairstyle, Dupatta aur Jewelry Setting",
        "Pre-Bridal Hydra Facial aur Full De-Tan",
        "Full Body Waxing, Manicure aur Pedicure",
        "Free Engagement Hair & Look Trial",
      ],
    },
    image: royalBridalSuiteImg,
    imageAlt: "Private candlelit royal Indian bridal dressing suite with makeup artist",
    highlight: true,
  },
  {
    id: "groom-makeover-combo",
    audience: { en: "Groom Special", hinglish: "Dulha Special" },
    title: {
      en: "Dulha Executive Makeover",
      hinglish: "Dulha Executive Makeover",
    },
    subtitle: {
      en: "Sharp haircut, sculpted beard, luminous skin treatment, and camera-ready finish.",
      hinglish: "Sharp cut, perfect beard sculpting, glowing facial aur wedding photos ke liye camera-ready look.",
    },
    originalPrice: 4800,
    offerPrice: 3299,
    durationLabel: "120 mins · Single Visit",
    inclusions: {
      en: [
        "Signature Fade or Scissor Cut + Styling",
        "Hot-Towel Beard Sculpt & Spa",
        "Gold Radiance Facial & Face De-Tan",
        "Relaxing Head Massage & Hair Wash",
      ],
      hinglish: [
        "Signature Fade ya Scissor Cut + Styling",
        "Hot-Towel Beard Sculpt & Steam Spa",
        "Gold Glow Facial aur Full Face De-Tan",
        "Relaxing Head Massage aur Hair Wash",
      ],
    },
    image: groomLoungeImg,
    imageAlt: "Indian groom in black and gold sherwani standing before an arched salon mirror",
    highlight: true,
  },
  {
    id: "mumbra-signature-combo",
    audience: { en: "Best Value Combo", hinglish: "Value Combo" },
    title: {
      en: "Haircut + Keratin Express + Spa",
      hinglish: "Haircut + Keratin Express + Spa",
    },
    subtitle: {
      en: "Our most popular monthly transformation combo for effortless frizz-free hair.",
      hinglish: "Har season ka sabse popular combo — naya cut, silky keratin finish aur deep nourishment ek saath.",
    },
    originalPrice: 5400,
    offerPrice: 3799,
    durationLabel: "150 mins · Unisex",
    inclusions: {
      en: [
        "Custom Precision Cut by Master Stylist",
        "Express Keratin Frizz-Control Treatment",
        "Deep Argan Hair Spa & Steam",
        "Sleek Blowout Finish",
      ],
      hinglish: [
        "Master Stylist se Custom Haircut",
        "Express Keratin Frizz-Control",
        "Deep Argan Hair Spa aur Steam",
        "Sleek Mirror-Shine Blow-Dry",
      ],
    },
    image: keratinSpaImg,
    imageAlt: "Haircut and keratin express makeover combo",
  },
  {
    id: "festive-duo-combo",
    audience: { en: "Eid & Festive", hinglish: "Eid & Festive" },
    title: {
      en: "Friends & Couple Glow Pass",
      hinglish: "Friends & Couple Glow Pass",
    },
    subtitle: {
      en: "Designed for two guests before Eid, receptions, or weekend family functions.",
      hinglish: "Eid, wedding reception ya family function ke liye 2 logon ka complete grooming & glow combo.",
    },
    originalPrice: 3400,
    offerPrice: 2299,
    durationLabel: "90 mins · For 2 Guests",
    inclusions: {
      en: [
        "2 Precision Haircuts & Blowdry / Styling",
        "2 Express De-Tan Cleanup Rituals",
        "Beard Sculpting or Eyebrow Threading",
        "Priority Zero-Wait Slot",
      ],
      hinglish: [
        "2 Precision Haircuts aur Styling",
        "2 Express De-Tan Skin Cleanups",
        "Beard Sculpting ya Eyebrow Shaping",
        "Priority Zero-Wait Booking Slot",
      ],
    },
    image: precisionCutImg,
    imageAlt: "Luxury styling session for couples and friends",
  },
];

export const INITIAL_DEMO_BOOKINGS: DemoBooking[] = [
  {
    id: "SHN-4821",
    name: "Ayesha Shaikh",
    phone: "9820411223",
    serviceId: "honey-balayage",
    serviceTitle: "Honey Caramel Balayage",
    price: 4499,
    date: new Date().toISOString().split("T")[0],
    time: "3:30 PM",
    stylist: "Samshad Bhai (Founder & Master Stylist)",
    notes: "Prefer warm caramel tones for cousin's reception.",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
  },
  {
    id: "SHN-4819",
    name: "Imran Qureshi",
    phone: "9819223344",
    serviceId: "groom-makeover-combo",
    serviceTitle: "Dulha Executive Makeover",
    price: 3299,
    date: new Date().toISOString().split("T")[0],
    time: "6:30 PM",
    stylist: "Farhan Khan (Fade & Beard Specialist)",
    notes: "Skin fade with natural beard line.",
    status: "Pending",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
];

export const MASTER_STYLISTS: StylistProfile[] = [
  {
    id: "stylist-samshad",
    name: "Samshad Bhai",
    isOwner: true,
    role: {
      en: "Founder & Creative Director",
      hinglish: "Founder & Master Hair Director",
    },
    experienceTag: {
      en: "12+ Yrs Experience",
      hinglish: "12+ Saal ka Tajurba",
    },
    bio: {
      en: "Renowned across Mumbra and Thane for face-framing precision cuts, corrective color rescues, and effortless luxury transformations.",
      hinglish: "Mumbra aur Thane me face-shape ke hisab se precision cuts, color corrections aur premium hair transformations ke liye mashhoor.",
    },
    specializations: {
      en: ["Precision Cuts", "Color Correction", "Keratin Specialist"],
      hinglish: ["Precision Cuts", "Color Correction", "Keratin Specialist"],
    },
    availabilityNote: {
      en: "Mon – Sun · Prior slot recommended",
      hinglish: "Rozana · Slot book karke aayein",
    },
    bookingStylistValue: "Samshad Bhai (Founder & Master Stylist)",
    recommendedServiceId: "precision-cut-women",
    image: stylistSamshadImg,
    imageAlt: "Master hairstylist Samshad Bhai holding brushed gold shears in dark studio",
  },
  {
    id: "stylist-farhan",
    name: "Farhan Khan",
    role: {
      en: "Senior Fade & Grooming Specialist",
      hinglish: "Senior Fade & Beard Artist",
    },
    experienceTag: {
      en: "8+ Yrs Experience",
      hinglish: "8+ Saal ka Tajurba",
    },
    bio: {
      en: "Known for razor-clean skin fades, symmetrical beard sculpting, and camera-ready Dulha grooming tailored for every wedding event.",
      hinglish: "Sharp skin fade, symmetrical beard sculpting aur shaadi-reception ke liye camera-ready Dulha makeover ke expert.",
    },
    specializations: {
      en: ["Skin & Taper Fades", "Beard Sculpting", "Groom Makeovers"],
      hinglish: ["Skin & Taper Fades", "Beard Sculpting", "Dulha Makeover"],
    },
    availabilityNote: {
      en: "Tue – Sun · 11 AM – 10 PM",
      hinglish: "Tue – Sun · 11 AM – 10 PM",
    },
    bookingStylistValue: "Farhan Khan (Fade & Beard Specialist)",
    recommendedServiceId: "mens-fade-beard",
    image: stylistFarhanImg,
    imageAlt: "Senior men's grooming specialist Farhan Khan inside obsidian barber lounge",
  },
  {
    id: "stylist-zoya",
    name: "Zoya Shaikh",
    role: {
      en: "Bridal & Balayage Color Lead",
      hinglish: "Bridal & Balayage Lead Artist",
    },
    experienceTag: {
      en: "9+ Yrs Experience",
      hinglish: "9+ Saal ka Tajurba",
    },
    bio: {
      en: "Creates luminous long-wear Nikah HD makeup and seamless honey-caramel balayage shades crafted specifically for Indian skin tones.",
      hinglish: "Long-lasting Nikah HD bridal makeup aur Indian skin tone ke hisab se seamless caramel balayage colour specialist.",
    },
    specializations: {
      en: ["Bridal HD Glam", "Honey Balayage", "Hair Botox"],
      hinglish: ["Bridal HD Glam", "Honey Balayage", "Hair Botox"],
    },
    availabilityNote: {
      en: "Wed – Mon · Private bridal suite",
      hinglish: "Wed – Mon · Private bridal suite",
    },
    bookingStylistValue: "Zoya Shaikh (Bridal & Hair Color Lead)",
    recommendedServiceId: "bridal-hd-makeup",
    image: stylistZoyaImg,
    imageAlt: "Senior bridal and hair colorist Zoya Shaikh inside luxury salon studio",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Sana Ansari",
    area: "Kausa, Mumbra",
    serviceTag: { en: "Royal Bridal Package", hinglish: "Royal Bridal Package" },
    quote: {
      en: "For my Nikah, I did not have to travel all the way to South Mumbai. The HD base stayed flawless for 12 hours and my family loved the calm, private bridal room.",
      hinglish: "Mere Nikah ke liye mujhe Bandra ya South Mumbai jaane ki zaroorat hi nahi padi. HD base 12 ghante bilkul fresh raha aur private room bahut comfortable tha.",
    },
    rating: 5,
  },
  {
    id: "rev-2",
    name: "Rehan Siddiqui",
    area: "Amrut Nagar, Mumbra",
    serviceTag: { en: "Taper Fade & Beard Sculpt", hinglish: "Taper Fade & Beard Sculpt" },
    quote: {
      en: "Cleanest taper fade and beard line in Mumbra. I sent a WhatsApp slot request at 2 PM and walked straight into the chair at 5 PM with zero waiting.",
      hinglish: "Mumbra me sabse clean taper fade aur beard setting yahi milti hai. 2 baje WhatsApp par slot book kiya aur 5 baje zero wait me kaam ho gaya.",
    },
    rating: 5,
  },
  {
    id: "rev-3",
    name: "Zeenat Merchant",
    area: "Shilphata Road, Thane",
    serviceTag: { en: "Keratin Smoothening", hinglish: "Keratin Smoothening" },
    quote: {
      en: "My frizzy hair finally survived Mumbai monsoon humidity without losing volume. Samshad Bhai genuinely suggests what suits your hair instead of pushing extras.",
      hinglish: "Mumbai ki baarish aur humidity me bhi mere baal silky aur frizz-free hain. Samshad Bhai faltu upsell nahi karte, jo suit karta hai wahi suggest karte hain.",
    },
    rating: 5,
  },
];

export const CATEGORY_LABELS: Record<ServiceCategory, { en: string; hinglish: string }> = {
  all: { en: "All Services", hinglish: "Sabhi Services" },
  hair: { en: "Hair & Cuts", hinglish: "Hair & Cuts" },
  color: { en: "Color & Keratin", hinglish: "Color & Keratin" },
  mens: { en: "Men's Grooming", hinglish: "Men's Grooming" },
  bridal: { en: "Bridal & Makeup", hinglish: "Bridal & Makeup" },
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      services: string;
      packages: string;
      stylist: string;
      reviews: string;
      visit: string;
      bookNow: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      stats: { value: string; label: string }[];
    };
    services: {
      kicker: string;
      title: string;
      subtitle: string;
      bookBtn: string;
      waBtn: string;
      emptyState: string;
    };
    packages: {
      kicker: string;
      title: string;
      subtitle: string;
      saveLabel: string;
      bookBtn: string;
      waBtn: string;
      includedLabel: string;
    };
    ai: {
      kicker: string;
      title: string;
      subtitle: string;
      placeholder: string;
      sendBtn: string;
      thinking: string;
      greeting: string;
      promptsLabel: string;
      prompts: { label: string; text: string; serviceId: string }[];
      bookSuggested: string;
      retryLabel: string;
    };
    reviews: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    visit: {
      kicker: string;
      title: string;
      subtitle: string;
      directionsBtn: string;
      callBtn: string;
      waBtn: string;
      copyBtn: string;
      copiedMsg: string;
      mapTitle: string;
      mapSubtitle: string;
    };
    footer: {
      tagline: string;
      customizeBtn: string;
      copyright: string;
    };
    mobileBar: {
      call: string;
      whatsapp: string;
      book: string;
    };
  }
> = {
  en: {
    nav: {
      services: "Services",
      packages: "Packages",
      stylist: "AI Stylist",
      reviews: "Reviews",
      visit: "Visit",
      bookNow: "Book Now",
    },
    hero: {
      kicker: "Amrut Nagar, Kausa · Mumbra, Thane",
      headline: "Signature hair, grooming & bridal artistry in Mumbra.",
      subheadline:
        "Experience precision cuts, humidity-proof keratin, razor-sharp men's fades, and private bridal glam—reserved effortlessly online or directly on WhatsApp.",
      primaryCta: "Book Appointment",
      secondaryCta: "Book on WhatsApp",
      stats: [
        { value: "4.9 / 5", label: "Local Client Rating" },
        { value: "1,800+", label: "Mumbra Transformations" },
        { value: "12+ Yrs", label: "Master Styling Craft" },
        { value: "10 AM – 10 PM", label: "Open All 7 Days" },
      ],
    },
    services: {
      kicker: "01. Curated Menu",
      title: "Transparent salon services built for Mumbai weather.",
      subtitle:
        "Choose a category below to compare duration and pricing. Reserve a slot in seconds or message us directly on WhatsApp.",
      bookBtn: "Book Slot",
      waBtn: "WhatsApp",
      emptyState: "No services match this category yet.",
    },
    packages: {
      kicker: "02. Exclusive Combos",
      title: "Bridal, groom & festive packages.",
      subtitle:
        "Curated all-in-one value passes tailored for Nikah, receptions, Eid celebrations, and monthly grooming—with genuine package savings.",
      saveLabel: "Save",
      bookBtn: "Reserve Package",
      waBtn: "Ask on WhatsApp",
      includedLabel: "What's included",
    },
    ai: {
      kicker: "04. Personal Style Advice",
      title: "Ask our AI Hair & Style Consultant.",
      subtitle:
        "Tell us your hair texture, face shape, or upcoming wedding/Eid event. Get honest cut, color, or grooming advice aligned with our Mumbra menu.",
      placeholder: "E.g. Frizzy wavy hair, looking for a low-maintenance cut & color...",
      sendBtn: "Ask Stylist",
      thinking: "Preparing your style recommendation...",
      greeting:
        "Welcome to Shaan Unisex Salon, Mumbra. Share your hair type, face shape, or occasion—like a Nikah, Eid, or fresh fade—and I will suggest the best cut, color, or combo for you.",
      promptsLabel: "Quick questions",
      prompts: [
        {
          label: "Humidity-safe frizz fix",
          text: "My hair gets very frizzy in Mumbai humidity. Should I book Keratin or Hair Botox?",
          serviceId: "keratin-gloss",
        },
        {
          label: "Best caramel shade",
          text: "Which warm balayage shade suits medium Indian skin tones without bleaching too light?",
          serviceId: "honey-balayage",
        },
        {
          label: "Sharp fade & beard",
          text: "I have a round face and thick beard. What taper fade and beard shape will look sharpest?",
          serviceId: "mens-fade-beard",
        },
      ],
      bookSuggested: "Book Recommended Service",
      retryLabel: "Please try again.",
    },
    reviews: {
      kicker: "05. Client Voices",
      title: "Trusted across Kausa, Amrut Nagar & Shilphata.",
      subtitle: "Real appointments from families, grooms, brides, and regulars around Mumbra.",
    },
    visit: {
      kicker: "06. Visit the Salon",
      title: "Minutes from Mumbra Station, designed for calm.",
      subtitle:
        "Walk in or book an appointment slot for zero wait time. Private bridal room available on prior confirmation.",
      directionsBtn: "Google Maps Directions",
      callBtn: "Call Salon",
      waBtn: "WhatsApp Concierge",
      copyBtn: "Copy Address",
      copiedMsg: "Address copied to clipboard",
      mapTitle: "Amrut Nagar · Kausa Corridor",
      mapSubtitle: "Easy auto & parking access off Old Mumbai–Pune Highway",
    },
    footer: {
      tagline: "Precision cuts, color mastery, men's grooming & private bridal care in Mumbra.",
      customizeBtn: "Customize Demo",
      copyright: "All rights reserved.",
    },
    mobileBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      book: "Book Slot",
    },
  },
  hinglish: {
    nav: {
      services: "Services",
      packages: "Packages",
      stylist: "AI Stylist",
      reviews: "Reviews",
      visit: "Location",
      bookNow: "Book Karein",
    },
    hero: {
      kicker: "Amrut Nagar, Kausa · Mumbra, Thane",
      headline: "Mumbra ka premium hair, grooming aur bridal salon.",
      subheadline:
        "Precision haircuts, Mumbai humidity-safe keratin, sharp men's fades aur private bridal makeup — ab seedha website ya WhatsApp par turant slot book karein.",
      primaryCta: "Appointment Book Karein",
      secondaryCta: "WhatsApp Par Book Karein",
      stats: [
        { value: "4.9 / 5", label: "Mumbra Client Rating" },
        { value: "1,800+", label: "Happy Clients" },
        { value: "12+ Yrs", label: "Master Stylist Experience" },
        { value: "10 AM – 10 PM", label: "Rozana Khula" },
      ],
    },
    services: {
      kicker: "01. Hamara Menu",
      title: "Saaf rates, Mumbai weather ke hisab se best care.",
      subtitle:
        "Category select karke duration aur price compare karein. Ek click me online slot book karein ya WhatsApp par poochein.",
      bookBtn: "Slot Book Karein",
      waBtn: "WhatsApp",
      emptyState: "Is category me abhi koi service available nahi hai.",
    },
    packages: {
      kicker: "02. Special Combos",
      title: "Bridal, dulha aur festive value packages.",
      subtitle:
        "Nikah, reception, Eid aur monthly grooming ke liye banayi gayi complete combos — seedha package savings ke saath.",
      saveLabel: "Bachat",
      bookBtn: "Package Book Karein",
      waBtn: "WhatsApp Par Poochein",
      includedLabel: "Isme kya shamil hai",
    },
    ai: {
      kicker: "04. Free Style Salah",
      title: "Apne AI Hair & Style Consultant se poochein.",
      subtitle:
        "Apna hair type, face shape ya aane wala function batayein. Hum aapko Mumbra menu ke hisab se best cut, colour aur package suggest karenge.",
      placeholder: "Jaise: Baal bahut frizzy hain, Nikah ke liye best look batao...",
      sendBtn: "Salah Lein",
      thinking: "Aapke liye best look tayar ho raha hai...",
      greeting:
        "Shaan Unisex Salon, Mumbra me aapka swagat hai! Apna hair type, face shape ya function (shaadi, Eid, college look) batayein — main aapko perfect cut, colour ya combo bataunga.",
      promptsLabel: "Quick sawaal",
      prompts: [
        {
          label: "Frizzy baalon ka ilaaj",
          text: "Mumbai ki humidity se mere baal bahut frizzy ho jaate hain. Keratin karwaun ya Hair Botox?",
          serviceId: "keratin-gloss",
        },
        {
          label: "Natural caramel colour",
          text: "Medium Indian skin tone par kaunsa warm balayage shade bina zyada bleach ke best lagega?",
          serviceId: "honey-balayage",
        },
        {
          label: "Best fade & beard",
          text: "Mera face round hai aur beard thick hai. Kaunsa taper fade aur beard look sharp lagega?",
          serviceId: "mens-fade-beard",
        },
      ],
      bookSuggested: "Ye Service Book Karein",
      retryLabel: "Dobara koshish karein.",
    },
    reviews: {
      kicker: "05. Client Reviews",
      title: "Kausa, Amrut Nagar aur Shilphata ka bharosa.",
      subtitle: "Hamare real Mumbra guests, dulhe, brides aur regular clients ka experience.",
    },
    visit: {
      kicker: "06. Salon Aayein",
      title: "Mumbra Station se sirf kuch minute door.",
      subtitle:
        "Seedha walk-in karein ya zero waiting ke liye pehle se appointment book karein. Private bridal suite booking par available hai.",
      directionsBtn: "Google Maps Directions",
      callBtn: "Call Karein",
      waBtn: "WhatsApp Message",
      copyBtn: "Address Copy Karein",
      copiedMsg: "Address copy ho gaya!",
      mapTitle: "Amrut Nagar · Kausa Main Road",
      mapSubtitle: "Old Mumbai–Pune Highway se aasan auto aur parking access",
    },
    footer: {
      tagline: "Mumbra me precision haircuts, colour mastery, men's grooming aur private bridal studio.",
      customizeBtn: "Customize Demo",
      copyright: "Sabhi adhikar surakshit.",
    },
    mobileBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      book: "Book Karein",
    },
  },
};
