import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Check,
  Calendar,
  Clock,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Copy,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  BookingSelection,
  ComboPackage,
  DemoBooking,
  Language,
  ServiceItem,
  ShopConfig,
} from "../types";
import { STYLISTS, TIME_SLOTS } from "../data/salonData";
import { buildWhatsAppUrl, formatINR, isValidIndianPhone } from "../utils/format";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  shopConfig: ShopConfig;
  services: ServiceItem[];
  packages: ComboPackage[];
  initialSelection: BookingSelection | null;
  initialStylistName?: string | null;
  onBookingCreated: (booking: DemoBooking) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  language,
  shopConfig,
  services,
  packages,
  initialSelection,
  initialStylistName,
  onBookingCreated,
}: BookingModalProps) {
  const isHi = language === "hinglish";
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selection, setSelection] = useState<BookingSelection | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[2]);
  const [stylist, setStylist] = useState(`${shopConfig.ownerStylist} (Founder & Master Stylist)`);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<DemoBooking | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const todayISO = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (isOpen) {
      setError("");
      setConfirmed(null);
      setCopiedId(false);
      setStylist(
        initialStylistName || `${shopConfig.ownerStylist} (Founder & Master Stylist)`
      );
      if (!date) setDate(todayISO);
      if (initialSelection) {
        setSelection(initialSelection);
        setStep(2);
      } else {
        setSelection(null);
        setStep(1);
      }
    }
  }, [isOpen, initialSelection, initialStylistName, shopConfig.ownerStylist, todayISO, date]);

  const stylistOptions = [
    `${shopConfig.ownerStylist} (Founder & Master Stylist)`,
    ...STYLISTS.slice(1),
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selection) {
      setError(isHi ? "Pehle ek service ya package select karein." : "Please select a service or package first.");
      return;
    }
    if (!name.trim() || name.trim().length < 2) {
      setError(isHi ? "Apna poora naam enter karein." : "Please enter your full name.");
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError(
        isHi
          ? "Valid 10-digit Indian mobile number dalein."
          : "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }
    if (!date || !time) {
      setError(isHi ? "Date aur preferred time slot select karein." : "Please pick a date and time slot.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    let bookingRef = `SHN-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service: selection.title,
          price: formatINR(selection.price),
          date,
          time,
          stylist,
          notes: notes.trim(),
        }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data?.booking?.id) bookingRef = data.booking.id;
      }
    } catch {
      // Keep client demo functional offline
    }

    const created: DemoBooking = {
      id: bookingRef,
      name: name.trim(),
      phone: phone.trim(),
      serviceId: selection.id,
      serviceTitle: selection.title,
      price: selection.price,
      date,
      time,
      stylist,
      notes: notes.trim(),
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    onBookingCreated(created);
    setConfirmed(created);
    setIsSubmitting(false);
    setStep(3);
  };

  const handleCopyRef = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(confirmed.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Ignore
    }
  };

  const whatsAppConfirmUrl = confirmed
    ? buildWhatsAppUrl(
        shopConfig.whatsappNumber,
        isHi
          ? `Assalam Alaikum / Hello ${shopConfig.name}!\nMaine apna slot confirm kiya hai.\n\nBooking Ref: ${confirmed.id}\nName: ${confirmed.name}\nPhone: ${confirmed.phone}\nService: ${confirmed.serviceTitle} (${formatINR(confirmed.price)})\nDate: ${confirmed.date}\nTime: ${confirmed.time}\nStylist: ${confirmed.stylist}${confirmed.notes ? `\nNotes: ${confirmed.notes}` : ""}`
          : `Hello ${shopConfig.name}, I would like to confirm my appointment:\n\nRef: ${confirmed.id}\nName: ${confirmed.name}\nPhone: ${confirmed.phone}\nService: ${confirmed.serviceTitle} (${formatINR(confirmed.price)})\nDate: ${confirmed.date}\nTime: ${confirmed.time}\nStylist: ${confirmed.stylist}${confirmed.notes ? `\nNotes: ${confirmed.notes}` : ""}`
      )
    : "#";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl max-h-[92vh] flex flex-col bg-[#101013] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.07]">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {[1, 2, 3].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx <= step ? "w-8 bg-[#DFBA73]" : "w-4 bg-white/12"
                      }`}
                    />
                  ))}
                </div>
                <h2 id="booking-modal-title" className="font-display text-2xl font-medium text-[#F6F3EC] tracking-tight">
                  {step === 1
                    ? isHi ? "Service ya Package chunein" : "Select your experience"
                    : step === 2
                    ? isHi ? "Apna slot lock karein" : "Lock your preferred slot"
                    : isHi ? "Slot confirm ho gaya" : "Your appointment pass"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#A9A49A] hover:text-[#F6F3EC] hover:bg-white/[0.06] transition-colors"
                aria-label="Close booking dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto custom-scrollbar px-6 py-5 space-y-5">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs text-[#DFBA73] tracking-wide mb-3">
                      {isHi ? "Bridal, Dulha & Combo Packages" : "Bridal, Groom & Combo Packages"}
                    </h3>
                    <div className="space-y-2">
                      {packages.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => {
                            setSelection({
                              id: pkg.id,
                              title: pkg.title[language],
                              price: pkg.offerPrice,
                              durationLabel: pkg.durationLabel,
                              kind: "package",
                            });
                            setStep(2);
                          }}
                          className="w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-2xl text-left bg-white/[0.03] border border-white/[0.07] hover:border-[#DFBA73]/40 hover:bg-white/[0.055] transition-all group"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F6F3EC] group-hover:text-[#F0D8A3] transition-colors truncate">
                              {pkg.title[language]}
                            </p>
                            <p className="text-xs text-[#A9A49A] mt-0.5 truncate">
                              {pkg.audience[language]} · {pkg.durationLabel}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-mono text-sm font-medium text-[#DFBA73] tabular-nums">
                              {formatINR(pkg.offerPrice)}
                            </p>
                            <p className="font-mono text-[11px] text-[#76726A] line-through tabular-nums">
                              {formatINR(pkg.originalPrice)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs text-[#A9A49A] tracking-wide mb-3">
                      {isHi ? "Individual Salon Services" : "Individual Salon Services"}
                    </h3>
                    <div className="space-y-2">
                      {services.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setSelection({
                              id: svc.id,
                              title: svc.name[language],
                              price: svc.price,
                              durationLabel: `${svc.durationMins} mins`,
                              kind: "service",
                            });
                            setStep(2);
                          }}
                          className="w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-2xl text-left bg-white/[0.025] border border-white/[0.06] hover:border-[#DFBA73]/40 hover:bg-white/[0.05] transition-all group"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F6F3EC] group-hover:text-[#F0D8A3] transition-colors truncate">
                              {svc.name[language]}
                            </p>
                            <p className="text-xs text-[#A9A49A] mt-0.5 tabular-nums">
                              {svc.durationMins} mins · {svc.stylistNote[language]}
                            </p>
                          </div>
                          <span className="font-mono text-sm font-medium text-[#DFBA73] tabular-nums shrink-0">
                            {formatINR(svc.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && selection && (
                <form id="booking-form" onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[#DFBA73]/30 bg-[#DFBA73]/[0.07]">
                    <div className="min-w-0">
                      <p className="text-xs text-[#DFBA73]">
                        {selection.kind === "package" ? "Selected Package" : "Selected Service"}
                      </p>
                      <p className="text-sm font-semibold text-[#F6F3EC] truncate mt-0.5">
                        {selection.title}
                      </p>
                      <p className="text-xs text-[#A9A49A] mt-0.5">{selection.durationLabel}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono text-base font-semibold text-[#F0D8A3] tabular-nums">
                        {formatINR(selection.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs text-[#A9A49A] hover:text-[#F6F3EC] underline underline-offset-4 mt-1"
                      >
                        {isHi ? "Badlein" : "Change"}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl border border-red-400/30 bg-red-500/10 text-red-200 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-name" className="block text-xs text-[#A9A49A] mb-1.5">
                        {isHi ? "Aapka Naam *" : "Full Name *"}
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isHi ? "Jaise: Ayesha Shaikh" : "e.g. Ayesha Shaikh"}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className="block text-xs text-[#A9A49A] mb-1.5">
                        {isHi ? "Mobile / WhatsApp *" : "Mobile / WhatsApp *"}
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98201 23456"
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono tabular-nums bg-black/50 border border-white/12 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-date" className="flex items-center gap-1.5 text-xs text-[#A9A49A] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#DFBA73]" />
                        {isHi ? "Date Chunein *" : "Preferred Date *"}
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        min={todayISO}
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-stylist" className="block text-xs text-[#A9A49A] mb-1.5">
                        {isHi ? "Stylist Pasand" : "Preferred Stylist"}
                      </label>
                      <select
                        id="bk-stylist"
                        value={stylist}
                        onChange={(e) => setStylist(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] focus:border-[#DFBA73] focus:outline-none"
                      >
                        {stylistOptions.map((st) => (
                          <option key={st} value={st} className="bg-[#101013] text-[#F6F3EC]">
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs text-[#A9A49A] mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#DFBA73]" />
                      {isHi ? "Time Slot *" : "Time Slot *"}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`px-2 py-2.5 rounded-full text-xs font-mono tabular-nums border transition-all whitespace-nowrap ${
                              active
                                ? "border-[#DFBA73] gold-btn font-semibold"
                                : "border-white/10 bg-white/[0.03] text-[#EDE9E0] hover:border-white/25"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-notes" className="block text-xs text-[#A9A49A] mb-1.5">
                      {isHi ? "Koi khaas request? (Optional)" : "Notes or Hair Request (Optional)"}
                    </label>
                    <textarea
                      id="bk-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isHi
                          ? "Jaise: Shaadi ke liye soft waves, ya specific beard style..."
                          : "e.g. Preparing for a reception, prefer ammonia-free color..."
                      }
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-black/50 border border-white/12 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none resize-none"
                    />
                  </div>
                </form>
              )}

              {step === 3 && confirmed && (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-4 rounded-2xl border border-[#DFBA73]/30 bg-[#DFBA73]/[0.07]">
                    <CheckCircle2 className="w-5 h-5 text-[#DFBA73] shrink-0 mt-0.5" />
                    <div className="text-sm text-[#F6F3EC]">
                      <p className="font-medium">
                        {isHi
                          ? `Shukriya ${confirmed.name}! Aapka slot reserve hai.`
                          : `Thank you, ${confirmed.name}. Your pass is ready.`}
                      </p>
                      <p className="text-xs text-[#A9A49A] mt-1">
                        {isHi
                          ? "Instant confirmation ke liye WhatsApp par details bhej dein."
                          : "Send this pass to the salon on WhatsApp for instant confirmation."}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/40 divide-y divide-white/[0.07] text-sm">
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs text-[#A9A49A]">Booking Ref</span>
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#DFBA73] hover:text-[#F0D8A3]"
                      >
                        {confirmed.id}
                        {copiedId ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs text-[#A9A49A]">Service</span>
                      <span className="text-[#F6F3EC] font-medium text-right max-w-[60%] truncate">
                        {confirmed.serviceTitle}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs text-[#A9A49A]">Date & Time</span>
                      <span className="font-mono text-xs text-[#F6F3EC] tabular-nums">
                        {confirmed.date} · {confirmed.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs text-[#A9A49A]">Stylist</span>
                      <span className="text-xs text-[#EDE9E0] text-right max-w-[60%] truncate">
                        {confirmed.stylist}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs text-[#A9A49A]">Estimated Total</span>
                      <span className="font-mono text-sm font-semibold text-[#F0D8A3] tabular-nums">
                        {formatINR(confirmed.price)}
                      </span>
                    </div>
                  </div>

                  <a
                    href={whatsAppConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold gold-btn transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {isHi ? "WhatsApp Par Confirmation Bhejein" : "Send Pass on WhatsApp"}
                  </a>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-white/[0.07] bg-white/[0.015]">
              {step === 2 ? (
                <>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#A9A49A] hover:text-[#F6F3EC] hover:bg-white/[0.05] transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {isHi ? "Peeche" : "Back"}
                  </button>
                  <button
                    type="submit"
                    form="booking-form"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold gold-btn disabled:opacity-60 transition-all whitespace-nowrap"
                  >
                    {isSubmitting
                      ? isHi ? "Save ho raha hai..." : "Booking..."
                      : isHi ? "Confirm Booking" : "Confirm Booking"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              ) : step === 3 ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto px-6 py-2 rounded-full text-sm font-medium border border-white/15 text-[#F6F3EC] hover:border-[#DFBA73]/60 transition-colors whitespace-nowrap"
                >
                  {isHi ? "Band Karein" : "Done"}
                </button>
              ) : (
                <p className="text-xs text-[#A9A49A]">
                  {isHi ? "Salon par payment karein · Zero advance required" : "Pay at the salon · No advance required"}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
