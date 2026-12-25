import { useState, useRef, useEffect, FormEvent } from "react";
import { motion } from "motion/react";
import { Send, ArrowUpRight, RotateCcw, AlertCircle, Sparkles, MessageCircle } from "lucide-react";
import {
  BookingSelection,
  ChatMessage,
  ComboPackage,
  Language,
  ServiceItem,
  ShopConfig,
} from "../types";
import { UI_COPY } from "../data/salonData";
import {
  AI_EXTRA_PROMPTS,
  FACE_SHAPE_GUIDE,
  TREATMENT_COMPARISON,
} from "../data/salonDetailsData";
import { buildWhatsAppUrl, formatINR } from "../utils/format";

interface AiConsultantSectionProps {
  language: Language;
  shopConfig: ShopConfig;
  services: ServiceItem[];
  packages: ComboPackage[];
  onBookSelection: (selection: BookingSelection) => void;
  standalone?: boolean;
}

export function AiConsultantSection({
  language,
  shopConfig,
  services,
  packages,
  onBookSelection,
  standalone = false,
}: AiConsultantSectionProps) {
  const copy = UI_COPY[language].ai;
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "model", content: copy.greeting },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);
  const chatListRef = useRef<HTMLDivElement>(null);
  const topSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "model") {
        return [{ role: "model", content: copy.greeting }];
      }
      return prev;
    });
  }, [copy.greeting]);

  useEffect(() => {
    if (messages.length <= 1 && !isLoading) return;
    const container = chatListRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [messages.length, isLoading]);

  const buildCatalogSummary = () => {
    const svcLines = services.map(
      (s) => `- ${s.name[language]}: ${formatINR(s.price)} (${s.durationMins} mins)`
    );
    const pkgLines = packages.map(
      (p) => `- Package "${p.title[language]}": ${formatINR(p.offerPrice)} (Worth ${formatINR(p.originalPrice)})`
    );
    return [...svcLines, ...pkgLines].join("\n");
  };

  const sendMessage = async (promptText: string, suggestedServiceId?: string, scrollToChat = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    if (scrollToChat && topSectionRef.current) {
      topSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setErrorMsg(null);
    setLastPrompt(trimmed);

    const historySnapshot = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          language,
          shopName: shopConfig.name,
          stylistName: shopConfig.ownerStylist,
          locationLabel: `${shopConfig.addressLine2}, ${shopConfig.cityLabel}`,
          catalogSummary: buildCatalogSummary(),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setErrorMsg(data.error || copy.retryLabel);
      } else if (data.text) {
        let matchedId = suggestedServiceId;
        if (!matchedId) {
          const lower = String(data.text).toLowerCase();
          const hit = services.find(
            (s) =>
              lower.includes(s.name.en.split(" ")[0].toLowerCase()) ||
              lower.includes(s.category)
          );
          if (hit) matchedId = hit.id;
        }

        setMessages([
          ...nextMessages,
          { role: "model", content: data.text, recommendedServiceId: matchedId },
        ]);
      }
    } catch {
      setErrorMsg("Unable to reach our style desk right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([{ role: "model", content: copy.greeting }]);
    setErrorMsg(null);
    setInput("");
  };

  const photoConsultUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber,
    `Hello ${shopConfig.name}, I would like to share a reference photo and ask ${shopConfig.ownerStylist} for a hair/style suggestion.`
  );

  return (
    <div id="ai-stylist">
      <section
        ref={topSectionRef}
        className={
          standalone
            ? "relative pt-28 pb-12 lg:pt-32 lg:pb-16 overflow-hidden"
            : "relative py-12 lg:py-16 border-t border-white/[0.06] overflow-hidden"
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full gold-glow-bg opacity-65"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Editorial Intro */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col justify-between gap-10"
            >
              <div>
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-4">
                  AI Style Consultant
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EC] leading-[1.06] text-balance">
                  Discover your{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.12em]">
                    signature
                  </span>{" "}
                  look instantly.
                </h1>
                <p className="text-base text-[#A9A49A] leading-relaxed mt-5 max-w-md">
                  {copy.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-[#76726A] tracking-wide">
                  {copy.promptsLabel}
                </p>
                <div className="flex flex-col gap-2.5">
                  {copy.prompts.map((prompt) => (
                    <button
                      key={prompt.label}
                      type="button"
                      disabled={isLoading}
                      onClick={() => sendMessage(prompt.text, prompt.serviceId)}
                      className="group flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl text-left text-sm text-[#EDE9E0] glass-surface hover:border-[#DFBA73]/40 hover:bg-white/[0.06] disabled:opacity-50 transition-all"
                    >
                      <span className="truncate">{prompt.label}</span>
                      <span className="w-7 h-7 rounded-full bg-white/[0.06] group-hover:bg-[#DFBA73] flex items-center justify-center shrink-0 transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#DFBA73] group-hover:text-[#080809] transition-colors" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Frosted Glass Chat Studio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 flex flex-col rounded-3xl glass-card overflow-hidden min-h-[500px] max-h-[600px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#DFBA73]/15 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#DFBA73]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F6F3EC] truncate">
                      {shopConfig.ownerStylist} Style Desk
                    </p>
                    <p className="text-xs text-[#A9A49A] truncate">
                      Instant style advice · Matched to our Mumbra menu
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-[#A9A49A] hover:text-[#F6F3EC] hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <div
                ref={chatListRef}
                className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4"
              >
                {messages.map((msg, idx) => {
                  const isUser = msg.role === "user";
                  const suggested = msg.recommendedServiceId
                    ? services.find((s) => s.id === msg.recommendedServiceId)
                    : undefined;

                  return (
                    <div
                      key={idx}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[88%] sm:max-w-[78%] px-5 py-3.5 text-sm leading-relaxed whitespace-pre-line ${
                          isUser
                            ? "rounded-3xl rounded-br-md gold-btn font-medium"
                            : "rounded-3xl rounded-bl-md bg-white/[0.045] border border-white/[0.07] text-[#F1EDE4]"
                        }`}
                      >
                        <p>{msg.content}</p>
                        {!isUser && suggested && idx > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              onBookSelection({
                                id: suggested.id,
                                title: suggested.name[language],
                                price: suggested.price,
                                durationLabel: `${suggested.durationMins} mins`,
                                kind: "service",
                              })
                            }
                            className="mt-3 pt-3 border-t border-white/[0.08] w-full flex items-center justify-between gap-2 text-xs font-medium text-[#DFBA73] hover:text-[#F0D8A3] transition-colors"
                          >
                            <span className="truncate">
                              {copy.bookSuggested}: {suggested.name[language]} ·{" "}
                              {formatINR(suggested.price)}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="px-5 py-3 rounded-full bg-white/[0.045] border border-white/[0.07] text-xs text-[#A9A49A]">
                      {copy.thinking}
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div className="flex items-start gap-2.5 px-4 py-3.5 rounded-2xl border border-red-400/30 bg-red-500/10 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p>{errorMsg}</p>
                      {lastPrompt && (
                        <button
                          type="button"
                          onClick={() => sendMessage(lastPrompt)}
                          className="mt-1.5 underline underline-offset-4 text-[#F6F3EC] hover:text-[#DFBA73]"
                        >
                          Try again
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 p-3.5 border-t border-white/[0.07] bg-white/[0.015]"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={copy.placeholder}
                  disabled={isLoading}
                  className="flex-1 min-w-0 px-5 py-3 rounded-full text-sm bg-black/50 border border-white/10 text-[#F6F3EC] placeholder:text-[#6E6A62] focus:border-[#DFBA73] focus:outline-none transition-colors"
                  aria-label={copy.placeholder}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold gold-btn disabled:opacity-40 disabled:shadow-none transition-all whitespace-nowrap shrink-0"
                >
                  <span className="hidden sm:inline">{copy.sendBtn}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {standalone && (
        <>
          {/* More Interactive Starter Scenarios */}
          <section className="py-12 lg:py-16 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-9">
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                  Popular Scenarios
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                  Tap a question to{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    ask instantly
                  </span>
                  .
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AI_EXTRA_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(item.text, item.serviceId, true)}
                    className="group text-left rounded-3xl glass-surface p-6 flex flex-col justify-between gap-5 hover:border-[#DFBA73]/40 hover:bg-white/[0.04] disabled:opacity-50 transition-all"
                  >
                    <div>
                      <p className="text-xs text-[#DFBA73] mb-2">
                        {item.category}
                      </p>
                      <h3 className="font-display text-lg font-medium text-[#F6F3EC] group-hover:text-[#F0D8A3] transition-colors">
                        {item.label}
                      </h3>
                      <p className="text-xs text-[#A9A49A] leading-relaxed mt-2">
                        “{item.text}”
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F0D8A3]">
                      Send to Desk
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Face Shape Cheat Sheet */}
          <section className="py-12 lg:py-16 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-9">
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                  Stylist Cheat Sheet
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                  Face shape &{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    cut geometry
                  </span>
                  .
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FACE_SHAPE_GUIDE.map((guide) => (
                  <article
                    key={guide.shape}
                    className="rounded-3xl glass-card p-6 sm:p-7 flex flex-col gap-5"
                  >
                    <h3 className="font-display text-2xl font-medium text-[#F0D8A3]">
                      {guide.shape}
                    </h3>
                    <div className="pt-4 border-t border-white/[0.07]">
                      <p className="text-xs font-medium text-[#D6D1C7] mb-1.5">
                        Women’s Cuts
                      </p>
                      <p className="text-sm text-[#A9A49A] leading-relaxed">
                        {guide.womenCut}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.07]">
                      <p className="text-xs font-medium text-[#D6D1C7] mb-1.5">
                        Men’s Fades & Beards
                      </p>
                      <p className="text-sm text-[#A9A49A] leading-relaxed">
                        {guide.menCut}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Keratin vs Hair Botox Comparison Ledger */}
          <section className="py-12 lg:py-16 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-9">
                <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-3">
                  Quick Treatment Comparison
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EC] leading-[1.08]">
                  Keratin vs.{" "}
                  <span className="font-editorial-italic text-[#F0D8A3] text-[1.1em]">
                    Hair Botox
                  </span>
                  .
                </h2>
              </div>

              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full min-w-[640px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.12] text-xs font-medium text-[#DFBA73]">
                      <th className="py-4 pr-6 w-1/4">Comparison Factor</th>
                      <th className="py-4 px-6 w-[37.5%]">Keratin Smoothening</th>
                      <th className="py-4 pl-6 w-[37.5%]">Hair Botox Deep Repair</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07] text-sm">
                    {TREATMENT_COMPARISON.map((row) => (
                      <tr key={row.factor}>
                        <td className="py-4 pr-6 text-[#D6D1C7] font-medium">
                          {row.factor}
                        </td>
                        <td className="py-4 px-6 text-[#A9A49A]">{row.keratin}</td>
                        <td className="py-4 pl-6 text-[#A9A49A]">{row.botox}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Human Stylist Photo Consultation Callout */}
              <div className="mt-10 rounded-3xl glass-card p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#DFBA73] tracking-wide mb-2">
                    Prefer a Human Eye?
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#F6F3EC]">
                    Send your reference photo directly to {shopConfig.ownerStylist}.
                  </h3>
                  <p className="text-sm text-[#A9A49A] leading-relaxed mt-2">
                    Share a current photo of your hair and your dream shade or cut on WhatsApp—our team replies with honest timing, shade safety, and pricing before you visit.
                  </p>
                </div>
                <a
                  href={photoConsultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold gold-btn transition-all whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Share Photo on WhatsApp
                </a>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
