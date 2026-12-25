export interface ServiceAddon {
  id: string;
  name: string;
  category: "Hair" | "Men's" | "Skin & Grooming" | "Bridal Prep";
  durationMins: number;
  price: number;
  note: string;
}

export interface StudioStandard {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProductPartner {
  name: string;
  origin: string;
  usedFor: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BridalPhase {
  phase: string;
  timing: string;
  title: string;
  tasks: string[];
}

export interface StylistExtraDetail {
  stylistId: string;
  languages: string;
  bestFor: string;
  chairTime: string;
  specialtyNote: string;
  signatureLooks: string[];
}

export interface TransitRoute {
  from: string;
  time: string;
  mode: string;
  directions: string;
}

export interface RushWindow {
  label: string;
  hours: string;
  crowd: string;
  recommendation: string;
}

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: "addon-hair-wash",
    name: "Luxury Hair Wash & Smooth Blowdry",
    category: "Hair",
    durationMins: 30,
    price: 499,
    note: "Soft-water cleanse, scalp massage & round-brush finish",
  },
  {
    id: "addon-root-touchup",
    name: "Ammonia-Free Root Touch-Up",
    category: "Hair",
    durationMins: 60,
    price: 1199,
    note: "100% grey coverage matched seamlessly to existing shade",
  },
  {
    id: "addon-scalp-detox",
    name: "Purifying Tea-Tree Scalp Detox",
    category: "Hair",
    durationMins: 35,
    price: 699,
    note: "Removes humidity buildup, oil & dandruff flakes",
  },
  {
    id: "addon-beard-lineup",
    name: "Express Beard Trim & Hot Towel Line-Up",
    category: "Men's",
    durationMins: 20,
    price: 249,
    note: "Precision cheek/neck line with disposable blade & serum",
  },
  {
    id: "addon-mens-color",
    name: "Men's Natural Global Hair Color",
    category: "Men's",
    durationMins: 40,
    price: 1099,
    note: "Natural black or espresso finish with zero harsh staining",
  },
  {
    id: "addon-brow-thread",
    name: "Eyebrow Shaping & Upper Lip Threading",
    category: "Skin & Grooming",
    durationMins: 15,
    price: 149,
    note: "Clean symmetry with soothing rosewater finish",
  },
  {
    id: "addon-party-makeup",
    name: "Guest / Reception Party Makeup & Hair",
    category: "Bridal Prep",
    durationMins: 90,
    price: 3999,
    note: "Soft dewy glam, curls or bun updo, and lashes included",
  },
  {
    id: "addon-draping",
    name: "Saree, Lehenga & Dupatta Draping",
    category: "Bridal Prep",
    durationMins: 25,
    price: 799,
    note: "Pleat-pressed pinning for effortless all-evening hold",
  },
];

export const PRODUCT_PARTNERS: ProductPartner[] = [
  {
    name: "L'Oréal Professionnel",
    origin: "Paris",
    usedFor: "Ammonia-free global color, INOA roots & Majirel shades",
  },
  {
    name: "Olaplex",
    origin: "California",
    usedFor: "Bond multiplication during balayage & heat-repair rituals",
  },
  {
    name: "Kérastase",
    origin: "Paris",
    usedFor: "Anti-frizz humidity protection & luxury deep hair spas",
  },
  {
    name: "Schwarzkopf Pro",
    origin: "Berlin",
    usedFor: "Smooth keratin infusions & gloss toning treatments",
  },
  {
    name: "Dyson Supersonic",
    origin: "Malmesbury",
    usedFor: "Low-heat precision blowouts that protect natural shine",
  },
  {
    name: "MAC Cosmetics",
    origin: "Toronto",
    usedFor: "Long-wear HD bridal bases matched to warm Indian undertones",
  },
];

export const STUDIO_STANDARDS: StudioStandard[] = [
  {
    index: "01",
    title: "Hospital-Grade Hygiene",
    description:
      "Every scissor, comb, and clipper guard is UV-sanitized between clients. Fresh sealed blades are opened in front of you for every shave and beard line-up.",
    detail: "Single-use towels & gowns",
  },
  {
    index: "02",
    title: "Filtered Soft-Water Wash",
    description:
      "Hard water causes dullness and color fade. Our wash stations use multi-stage filtered water to keep keratin, color, and scalp treatments vibrant longer.",
    detail: "Gentle on treated hair",
  },
  {
    index: "03",
    title: "Honest Price First",
    description:
      "Your stylist checks hair density, length, and condition during consultation and confirms the final amount before starting—never a surprise bill at checkout.",
    detail: "Zero hidden add-ons",
  },
  {
    index: "04",
    title: "Private Bridal Sanctuary",
    description:
      "A calm, enclosed bridal dressing room with warm mirror lighting, dedicated seating for one family guest, and full privacy for hijab-friendly styling.",
    detail: "Separate comfort zone",
  },
];

export const SALON_PROCESS: ProcessStep[] = [
  {
    step: "01.",
    title: "Texture & Face Consultation",
    duration: "5–10 min",
    description:
      "We assess your hairline, density, skin undertone, and daily styling habits so the look stays effortless weeks after you leave.",
  },
  {
    step: "02.",
    title: "Soft-Water Cleanse & Prep",
    duration: "10–15 min",
    description:
      "Unwind at our reclined basin with filtered warm water, sulfate-free shampoo, and a tension-melting scalp massage.",
  },
  {
    step: "03.",
    title: "Precision Cut, Color or Glam",
    duration: "30–160 min",
    description:
      "Unhurried work by your chosen senior artist using sealed authentic salon formulas suited to Mumbai's coastal humidity.",
  },
  {
    step: "04.",
    title: "Finishing & Homecare Plan",
    duration: "10 min",
    description:
      "Low-heat styling, mirror check from every angle, and simple practical tips on washing, drying, and maintaining your finish at home.",
  },
];

export const BRIDAL_TIMELINE: BridalPhase[] = [
  {
    phase: "Phase 01",
    timing: "4 Weeks Before",
    title: "Skin Reset & Hair Color Planning",
    tasks: [
      "Private consultation with Zoya Shaikh on Nikah/Walima outfits & jewelry",
      "Balayage, global color, or keratin smoothening session if desired",
      "Deep hydration facial & gentle exfoliation check",
    ],
  },
  {
    phase: "Phase 02",
    timing: "10 Days Before",
    title: "Pre-Bridal Glow & Trial Session",
    tasks: [
      "Complimentary bridal hair & dupatta pinning trial",
      "Hydra radiance facial & de-tan ritual for face, neck, and arms",
      "Trim refinement and deep Olaplex or protein hair spa",
    ],
  },
  {
    phase: "Phase 03",
    timing: "2 Days Before",
    title: "Polish, Wax & Final Finish",
    tasks: [
      "Full body waxing, threading, manicure & spa pedicure",
      "Soothing brightening sheet mask and lip/eye hydration prep",
      "Final confirmation of makeup call time and bridal room prep",
    ],
  },
  {
    phase: "Phase 04",
    timing: "Wedding / Nikah Day",
    title: "Unrushed Private Suite Glam",
    tasks: [
      "Waterproof HD or airbrush base built for 12+ hours under stage lights",
      "Intricate hairstyle, jewelry placement & dupatta draping",
      "Final touch-up kit briefing for effortless reception transitions",
    ],
  },
];

export const STYLIST_EXTRA_DETAILS: Record<string, StylistExtraDetail> = {
  "stylist-samshad": {
    stylistId: "stylist-samshad",
    languages: "English · Hindi · Marathi · Urdu",
    bestFor: "Restyle cuts, corrective color, thick/wavy Indian hair",
    chairTime: "45–60 min standard slot",
    specialtyNote:
      "Personally checks every complex color formulation and mentors all junior stylists on sectioning geometry.",
    signatureLooks: ["Soft Butterfly Layers", "Structured Blunt Bob", "Espresso Gloss Finish"],
  },
  "stylist-farhan": {
    stylistId: "stylist-farhan",
    languages: "English · Hindi · Urdu",
    bestFor: "Sharp fades, beard symmetry, wedding groom makeovers",
    chairTime: "40–50 min standard slot",
    specialtyNote:
      "Uses single-use German stainless blades and chilled soothing towels to eliminate razor burn on sensitive skin.",
    signatureLooks: ["Mid Skin Taper Fade", "Executive Box Beard", "Textured Crop Top"],
  },
  "stylist-zoya": {
    stylistId: "stylist-zoya",
    languages: "English · Hindi · Urdu",
    bestFor: "Nikah HD makeup, caramel balayage, hijab-friendly updos",
    chairTime: "60–180 min reserved slot",
    specialtyNote:
      "Specializes in luminous, skin-like bridal bases that photograph cleanly under warm mandap and stage lighting.",
    signatureLooks: ["Soft Velvet Nikah Glam", "Warm Honey Balayage", "Glass Hair Botox"],
  },
};

export const AI_EXTRA_PROMPTS = [
  {
    category: "Hair Care",
    label: "Dry & color-damaged hair",
    text: "My hair is dry from heat styling and old box dye. Between Hair Botox and Keratin, which repairs better?",
    serviceId: "hair-botox-repair",
  },
  {
    category: "Color & Shine",
    label: "Subtle grey coverage",
    text: "I want natural-looking grey coverage without looking jet black or artificial. Which shade should I pick?",
    serviceId: "global-color-touchup",
  },
  {
    category: "Bridal & Festive",
    label: "Nikah prep countdown",
    text: "My Nikah is in 3 weeks in Mumbra. What pre-bridal treatments and timeline do you recommend?",
    serviceId: "bridal-hd-makeup",
  },
  {
    category: "Men's Grooming",
    label: "De-tan before function",
    text: "I have sun tan and dull skin before my brother's reception. Which quick men's facial works best?",
    serviceId: "detan-hydra-groom",
  },
];

export const FACE_SHAPE_GUIDE = [
  {
    shape: "Round Face",
    womenCut: "Long face-framing layers, side-swept curtain bangs, or below-collarbone lob to add subtle vertical length.",
    menCut: "Mid or high taper fade with slightly taller textured volume on top and an angled, tighter cheek beard line.",
  },
  {
    shape: "Oval Face",
    womenCut: "Balanced proportions suit nearly every length—blunt collarbone bobs, butterfly layers, or glossy waves.",
    menCut: "Classic scissor cut, low drop fade, or slicked back executive style paired with a neat boxed beard.",
  },
  {
    shape: "Square Face",
    womenCut: "Soft feathered ends, airy honey balayage around the jawline, and rounded blowouts to soften crisp angles.",
    menCut: "Clean skin taper with soft natural texture on top and rounded fullness around the chin for balance.",
  },
];

export const TREATMENT_COMPARISON = [
  {
    factor: "Primary Goal",
    keratin: "Tames heavy frizz & smooths curl pattern",
    botox: "Deeply repairs dry, porous & damaged strands",
  },
  {
    factor: "Natural Volume",
    keratin: "Slightly sleeker, straighter silhouette",
    botox: "Keeps natural bounce and soft movement",
  },
  {
    factor: "Formula",
    keratin: "Formaldehyde-free humidity shield",
    botox: "Collagen, amino acids & protein infusion",
  },
  {
    factor: "Best For",
    keratin: "Thick, wavy, monsoon-frizzy hair",
    botox: "Bleached, brittle, or heat-stressed hair",
  },
  {
    factor: "Typical Stay",
    keratin: "3 – 5 months with sulfate-free wash",
    botox: "2.5 – 4 months with regular spa care",
  },
];

export const TRANSIT_ROUTES: TransitRoute[] = [
  {
    from: "Mumbra Railway Station",
    time: "5 mins",
    mode: "Auto / E-Rickshaw",
    directions:
      "Exit towards Mumbra East market road, turn onto Old Mumbai–Pune Highway heading past Kausa Talao toward Amrut Nagar Main Road.",
  },
  {
    from: "Kausa Circle & Talao",
    time: "2 mins",
    mode: "Walking / Auto",
    directions:
      "Walk straight down Amrut Nagar Main Road opposite Kausa Talao promenade; ground-floor glass storefront is on the right side.",
  },
  {
    from: "Shilphata Junction",
    time: "12 mins",
    mode: "Car / Bike",
    directions:
      "Take NH-48 towards Mumbra bypass/Old Highway entry. Turn left at Kausa Circle; dedicated two-wheeler & car parking bays nearby.",
  },
  {
    from: "Thane / Kalwa Station",
    time: "18–22 mins",
    mode: "Car / Train + Auto",
    directions:
      "Fast train from Thane to Mumbra takes ~10 minutes, followed by a quick 5-minute shared or direct auto straight to Amrut Nagar.",
  },
];

export const RUSH_WINDOWS: RushWindow[] = [
  {
    label: "Morning Calm",
    hours: "10:00 AM – 1:00 PM",
    crowd: "Quiet",
    recommendation: "Best for long color, keratin sessions & unhurried bridal consultations.",
  },
  {
    label: "Afternoon Express",
    hours: "1:00 PM – 5:00 PM",
    crowd: "Moderate",
    recommendation: "Ideal for quick haircuts, facials, root touch-ups, and walk-ins.",
  },
  {
    label: "Evening Peak",
    hours: "5:00 PM – 10:00 PM",
    crowd: "Busy",
    recommendation: "Reserve ahead online or on WhatsApp for zero-wait men's fades & styling.",
  },
];

export const SALON_AMENITIES = [
  {
    title: "Dedicated Parking",
    detail: "Convenient two-wheeler bays out front and easy car drop-off on Amrut Nagar Rd.",
  },
  {
    title: "Private Ladies & Bridal Zone",
    detail: "Enclosed styling sanctuary with warm vanity lights and hijab-friendly privacy.",
  },
  {
    title: "All Payment Modes",
    detail: "UPI (GPay, PhonePe, Paytm), debit/credit cards, and cash accepted with clear bills.",
  },
  {
    title: "Comfort & Refreshments",
    detail: "Complimentary chilled water, kahwa/tea on request, AC lounge & fast Wi-Fi.",
  },
  {
    title: "Prayer-Friendly Scheduling",
    detail: "Flexible pause or slot timing around namaz hours—just mention it when booking.",
  },
  {
    title: "Zero-Wait Appointment Guarantee",
    detail: "Confirmed online or WhatsApp slots get priority seating with your chosen stylist.",
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: "faq-walkin",
    question: "Do I need an appointment or can I walk in?",
    answer:
      "Walk-ins are always welcome, especially on weekday mornings and afternoons. For evenings (5–10 PM), weekends, or specific stylists like Samshad Bhai and Zoya Shaikh, we recommend booking online or via WhatsApp so you have zero waiting time.",
  },
  {
    id: "faq-privacy",
    question: "Do you have a private area for ladies and bridal styling?",
    answer:
      "Yes. Our Mumbra salon includes an enclosed, comfortable private section for bridal makeup, pre-bridal treatments, and hijab-friendly hair services with dedicated lighting and seating for a family member.",
  },
  {
    id: "faq-pricing",
    question: "Are the listed prices final or do they vary with hair length?",
    answer:
      "Cuts, fades, facials, and listed package combos have fixed transparent prices. Chemical treatments like balayage, keratin, and hair botox include a quick density check during consultation, and your final quote is always confirmed before we begin.",
  },
  {
    id: "faq-payment",
    question: "Which payment options do you accept?",
    answer:
      "We accept UPI (Google Pay, PhonePe, Paytm), all major credit/debit cards, and cash. Bridal package bookings can be locked in with a small advance and the balance settled on the event day.",
  },
  {
    id: "faq-products",
    question: "Are your hair colors and keratin treatments safe for Mumbai weather?",
    answer:
      "Every chemical service uses authentic, formaldehyde-free, or ammonia-free salon formulations from L'Oréal Professionnel, Olaplex, and Schwarzkopf Pro—selected specifically to hold shine and tame frizz in humid coastal air.",
  },
];

export const PACKAGE_FAQS: FaqItem[] = [
  {
    id: "pfaq-advance",
    question: "How early should I reserve a Royal Bridal or Groom package?",
    answer:
      "For peak wedding and Eid seasons, we recommend reserving bridal suites 3–6 weeks in advance so we can schedule your trial and pre-bridal skin prep calmly. Groom makeovers can be reserved 3–7 days prior.",
  },
  {
    id: "pfaq-custom",
    question: "Can I customize items inside a combo package?",
    answer:
      "Yes. If you want to swap a facial tier, add a family guest's party makeup, or split a bridal package across Mehndi, Nikah, and Walima days, message us on WhatsApp and we will prepare a custom quote.",
  },
  {
    id: "pfaq-venue",
    question: "Do you offer bridal makeup at the wedding venue or home in Mumbra?",
    answer:
      "Yes, on-venue bridal and family group bookings are available across Mumbra, Kausa, Shilphata, Kalwa, and Thane on prior confirmation. Venue travel fees depend on distance and team size.",
  },
  {
    id: "pfaq-duo",
    question: "Can two friends or a couple split the Glow Pass on different days?",
    answer:
      "The Friends & Couple Glow Pass is designed for a shared 90-minute visit to guarantee zero-wait dual seating, though same-week split redemptions can be arranged on request when booking.",
  },
];
