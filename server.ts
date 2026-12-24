import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json({ limit: "1mb" }));

interface HistoryItem {
  role: "user" | "model";
  content: string;
}

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  service: string;
  price?: string;
  date: string;
  time: string;
  stylist: string;
  notes: string;
  status: string;
  createdAt: string;
}

const appointments: BookingRecord[] = [];

// AI Hair & Style Consultation Endpoint (Interactions API with gemini-helium)
app.post("/api/consult", async (req, res) => {
  try {
    const { message, history, language, shopName, stylistName, locationLabel, catalogSummary } = req.body ?? {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a style question or hair description." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "AI Style Consultant is not configured yet. Please check your API key in Settings > Secrets.",
      });
    }

    const activeLang = language === "hinglish" ? "hinglish" : "en";
    const resolvedShop = typeof shopName === "string" && shopName.trim() ? shopName.trim() : "Shaan Unisex Salon";
    const resolvedStylist = typeof stylistName === "string" && stylistName.trim() ? stylistName.trim() : "Samshad Bhai";
    const resolvedLocation =
      typeof locationLabel === "string" && locationLabel.trim()
        ? locationLabel.trim()
        : "Amrut Nagar, Kausa, Mumbra, Thane (Mumbai)";

    const systemInstruction = `
You are the senior Hair & Style Consultant at "${resolvedShop}", a luxury unisex salon located at ${resolvedLocation}, led by master stylist ${resolvedStylist}.

Language rule:
${
  activeLang === "hinglish"
    ? "- Reply naturally in warm, polished Mumbai Hinglish (Hindi written in English script mixed naturally with clean English salon terms like 'balayage', 'skin fade', 'keratin', 'bridal glam', 'appointment'). Sound respectful, sharp, and genuinely helpful—not cartoonish."
    : "- Reply in refined, warm, concise English tailored to Mumbai clients."
}

Guidelines:
1. Give practical, flattering recommendations tailored to the user's hair texture, face shape, occasion (wedding, Eid, festive, college, office), or grooming goal.
2. When relevant, reference matching offerings and approximate INR pricing from our live menu below.
3. Keep replies concise (around 90-140 words), structured cleanly with short lines or concise points—easy to read on mobile.
4. End with a short, natural suggestion to book a slot with ${resolvedStylist} or confirm on WhatsApp.

Current Live Salon Menu & Packages:
${typeof catalogSummary === "string" && catalogSummary.trim() ? catalogSummary.trim() : "Precision Haircuts, Honey Caramel Balayage, Men's Taper Fade & Beard Sculpt, Keratin Gloss Treatment, Royal Bridal Suite, Groom Makeover Combo."}
`.trim();

    const safeHistory: HistoryItem[] = Array.isArray(history)
      ? history
          .filter(
            (h): h is HistoryItem =>
              Boolean(h) &&
              (h.role === "user" || h.role === "model") &&
              typeof h.content === "string" &&
              h.content.trim().length > 0
          )
          .slice(-8)
      : [];

    const inputSteps = [
      ...safeHistory.map((h) =>
        h.role === "user"
          ? { type: "user_input" as const, content: [{ type: "text" as const, text: h.content.trim() }] }
          : { type: "model_output" as const, content: [{ type: "text" as const, text: h.content.trim() }] }
      ),
      { type: "user_input" as const, content: [{ type: "text" as const, text: message.trim() }] },
    ];

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: inputSteps,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: "minimal",
      },
      store: false,
    });

    const replyText = interaction.output_text?.trim();
    if (!replyText) {
      return res.status(502).json({
        error: "Could not generate a recommendation right now. Please try again.",
      });
    }

    res.json({ text: replyText });
  } catch (error: unknown) {
    const errMessage =
      error instanceof Error ? error.message : "An unexpected error occurred during consultation.";
    console.error("Gemini Consultation Error:", error);
    res.status(500).json({ error: errMessage });
  }
});

// Appointment Booking Echo Endpoint
app.post("/api/book", (req, res) => {
  const { name, phone, service, price, date, time, stylist, notes } = req.body ?? {};

  if (!name || !phone || !service || !date || !time) {
    return res.status(400).json({ error: "Missing required booking details." });
  }

  const digits = String(phone).replace(/\D/g, "");
  if (digits.length < 10) {
    return res.status(400).json({ error: "Please provide a valid 10-digit mobile number." });
  }

  const booking: BookingRecord = {
    id: `SHN-${Math.floor(1000 + Math.random() * 9000)}`,
    name: String(name).trim().slice(0, 80),
    phone: String(phone).trim().slice(0, 20),
    service: String(service).trim().slice(0, 120),
    price: price ? String(price).trim().slice(0, 24) : undefined,
    date: String(date).trim().slice(0, 20),
    time: String(time).trim().slice(0, 24),
    stylist: stylist ? String(stylist).trim().slice(0, 60) : "Samshad Bhai",
    notes: notes ? String(notes).trim().slice(0, 400) : "",
    status: "Confirmed",
    createdAt: new Date().toISOString(),
  };

  appointments.unshift(booking);
  if (appointments.length > 100) appointments.pop();

  res.status(201).json({ success: true, booking });
});

app.get("/api/appointments", (_req, res) => {
  res.json(appointments);
});

async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        maxAge: "1y",
        immutable: true,
      })
    );
    app.use(express.static(distPath, { maxAge: "1h" }));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static files from dist.");
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
});
