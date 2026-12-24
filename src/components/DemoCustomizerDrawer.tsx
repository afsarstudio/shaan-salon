import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, RotateCcw, Trash2, Check, SlidersHorizontal } from "lucide-react";
import {
  BookingStatus,
  ComboPackage,
  DemoBooking,
  Language,
  ServiceItem,
  ShopConfig,
} from "../types";
import { formatINR } from "../utils/format";

interface DemoCustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  shopConfig: ShopConfig;
  onUpdateShopConfig: (next: ShopConfig) => void;
  services: ServiceItem[];
  onUpdateServicePrice: (id: string, price: number) => void;
  packages: ComboPackage[];
  onUpdatePackagePrice: (id: string, offerPrice: number) => void;
  bookings: DemoBooking[];
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
  onResetAll: () => void;
}

export function DemoCustomizerDrawer({
  isOpen,
  onClose,
  language,
  shopConfig,
  onUpdateShopConfig,
  services,
  onUpdateServicePrice,
  packages,
  onUpdatePackagePrice,
  bookings,
  onUpdateBookingStatus,
  onDeleteBooking,
  onResetAll,
}: DemoCustomizerDrawerProps) {
  const isHi = language === "hinglish";
  const [tab, setTab] = useState<"shop" | "prices" | "bookings">("shop");
  const [savedBanner, setSavedBanner] = useState(false);

  const flashSaved = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 1400);
  };

  const updateField = <K extends keyof ShopConfig>(key: K, value: ShopConfig[K]) => {
    onUpdateShopConfig({ ...shopConfig, [key]: value });
    flashSaved();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Customize Demo Panel"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md h-full flex flex-col bg-[#101013]/95 backdrop-blur-xl border-l border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.07]">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#DFBA73] mb-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {isHi ? "Live Client Pitch Mode" : "Live Demo Customizer"}
                </p>
                <h2 className="font-display text-xl font-medium text-[#F6F3EC] tracking-tight">
                  {isHi ? "Turant personalize karein" : "Edit shop details live"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#A9A49A] hover:text-[#F6F3EC] hover:bg-white/[0.06] transition-colors"
                aria-label="Close customizer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 mx-6 mt-4 rounded-full bg-black/50 border border-white/[0.08]">
              {(
                [
                  { id: "shop", label: "Shop Info" },
                  { id: "prices", label: "Rates" },
                  { id: "bookings", label: `Bookings (${bookings.length})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex-1 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    tab === t.id
                      ? "gold-btn font-semibold"
                      : "text-[#A9A49A] hover:text-[#F6F3EC]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-5 space-y-5">
              {savedBanner && (
                <div className="inline-flex items-center gap-1.5 text-xs text-[#DFBA73]">
                  <Check className="w-3.5 h-3.5" />
                  {isHi ? "Changes live update ho gaye" : "Saved locally — live on page"}
                </div>
              )}

              {tab === "shop" && (
                <div className="space-y-4">
                  <p className="text-xs text-[#A9A49A] leading-relaxed">
                    {isHi
                      ? "Client meeting ke dauran yahan unka naam, WhatsApp number aur Mumbra address daal kar seedha live demo dikhayein."
                      : "Swap in your client's exact shop name, WhatsApp number, and Mumbra address during the pitch. Changes persist in this browser."}
                  </p>

                  <div>
                    <label className="block text-xs text-[#A9A49A] mb-1">Salon Name</label>
                    <input
                      type="text"
                      value={shopConfig.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A9A49A] mb-1">Owner / Lead Stylist</label>
                    <input
                      type="text"
                      value={shopConfig.ownerStylist}
                      onChange={(e) => updateField("ownerStylist", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-[#A9A49A] mb-1">Display Phone</label>
                      <input
                        type="text"
                        value={shopConfig.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm font-mono bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#A9A49A] mb-1">WhatsApp (91...)</label>
                      <input
                        type="text"
                        value={shopConfig.whatsappNumber}
                        onChange={(e) => updateField("whatsappNumber", e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm font-mono bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#A9A49A] mb-1">Address Line 1</label>
                    <input
                      type="text"
                      value={shopConfig.addressLine1}
                      onChange={(e) => updateField("addressLine1", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A9A49A] mb-1">Address Line 2</label>
                    <input
                      type="text"
                      value={shopConfig.addressLine2}
                      onChange={(e) => updateField("addressLine2", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A9A49A] mb-1">Opening Hours</label>
                    <input
                      type="text"
                      value={shopConfig.hours}
                      onChange={(e) => updateField("hours", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {tab === "prices" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs text-[#DFBA73] mb-2.5">Packages (Offer Price ₹)</h3>
                    <div className="space-y-2.5">
                      {packages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="flex items-center justify-between gap-3 py-2 border-b border-white/[0.06]"
                        >
                          <span className="text-xs text-[#EDE9E0] truncate">
                            {pkg.title[language]}
                          </span>
                          <input
                            type="number"
                            min={0}
                            step={100}
                            value={pkg.offerPrice}
                            onChange={(e) => {
                              onUpdatePackagePrice(pkg.id, Math.max(0, Number(e.target.value) || 0));
                              flashSaved();
                            }}
                            className="w-24 px-3 py-1.5 rounded-lg text-xs text-right font-mono tabular-nums bg-black/50 border border-white/12 text-[#DFBA73] focus:border-[#DFBA73] focus:outline-none shrink-0"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs text-[#DFBA73] mb-2.5">Services (Price ₹)</h3>
                    <div className="space-y-2.5">
                      {services.map((svc) => (
                        <div
                          key={svc.id}
                          className="flex items-center justify-between gap-3 py-2 border-b border-white/[0.06]"
                        >
                          <span className="text-xs text-[#EDE9E0] truncate">
                            {svc.name[language]}
                          </span>
                          <input
                            type="number"
                            min={0}
                            step={50}
                            value={svc.price}
                            onChange={(e) => {
                              onUpdateServicePrice(svc.id, Math.max(0, Number(e.target.value) || 0));
                              flashSaved();
                            }}
                            className="w-24 px-3 py-1.5 rounded-lg text-xs text-right font-mono tabular-nums bg-black/50 border border-white/12 text-[#DFBA73] focus:border-[#DFBA73] focus:outline-none shrink-0"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === "bookings" && (
                <div className="space-y-3">
                  {bookings.length === 0 ? (
                    <p className="text-sm text-[#A9A49A] py-8 text-center">
                      {isHi ? "Abhi koi booking nahi hai." : "No demo bookings yet."}
                    </p>
                  ) : (
                    bookings.map((bk) => (
                      <div
                        key={bk.id}
                        className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F6F3EC] truncate">{bk.name}</p>
                            <p className="text-xs font-mono text-[#A9A49A] tabular-nums">
                              {bk.id} · {bk.phone}
                            </p>
                          </div>
                          <span className="font-mono text-xs text-[#DFBA73] tabular-nums shrink-0">
                            {formatINR(bk.price)}
                          </span>
                        </div>
                        <p className="text-xs text-[#EDE9E0]">{bk.serviceTitle}</p>
                        <p className="text-xs font-mono text-[#76726A] tabular-nums">
                          {bk.date} · {bk.time}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                          <select
                            value={bk.status}
                            onChange={(e) =>
                              onUpdateBookingStatus(bk.id, e.target.value as BookingStatus)
                            }
                            className="px-3 py-1.5 rounded-full text-xs bg-black/50 border border-white/12 text-[#EDE9E0] focus:border-[#DFBA73] focus:outline-none"
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => onDeleteBooking(bk.id)}
                            className="p-1.5 rounded-full text-[#76726A] hover:text-red-300 hover:bg-red-500/10 transition-colors"
                            aria-label={`Delete booking ${bk.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 text-xs text-[#A9A49A] hover:text-[#F6F3EC] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isHi ? "Reset Defaults" : "Reset Defaults"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full text-xs font-semibold gold-btn transition-all"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
