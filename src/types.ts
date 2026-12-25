export type Language = "en" | "hinglish";

export type ServiceCategory = "all" | "hair" | "color" | "mens" | "bridal";

export type BookingStatus = "Confirmed" | "Pending" | "Completed";

export interface LocalizedText {
  en: string;
  hinglish: string;
}

export interface ShopConfig {
  name: string;
  ownerStylist: string;
  phone: string;
  whatsappNumber: string; // Digits only with country code, e.g. 919820123456
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  cityLabel: string;
  hours: string;
  instagramHandle: string;
  mapsUrl: string;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, "all">;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  durationMins: number;
  stylistNote: LocalizedText;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ComboPackage {
  id: string;
  audience: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  originalPrice: number;
  offerPrice: number;
  durationLabel: string;
  inclusions: { en: string[]; hinglish: string[] };
  image: string;
  imageAlt: string;
  highlight?: boolean;
}

export interface BookingSelection {
  id: string;
  title: string;
  price: number;
  durationLabel: string;
  kind: "service" | "package";
}

export interface DemoBooking {
  id: string;
  name: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  price: number;
  date: string;
  time: string;
  stylist: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  area: string;
  serviceTag: LocalizedText;
  quote: LocalizedText;
  rating: number;
}

export interface ChatMessage {
  role: "user" | "model";
  content: string;
  recommendedServiceId?: string;
}

export interface StylistProfile {
  id: string;
  name: string;
  isOwner?: boolean;
  role: LocalizedText;
  experienceTag: LocalizedText;
  bio: LocalizedText;
  specializations: { en: string[]; hinglish: string[] };
  availabilityNote: LocalizedText;
  bookingStylistValue: string;
  recommendedServiceId: string;
  image: string;
  imageAlt: string;
}
