export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function cleanPhoneDigits(input: string): string {
  return input.replace(/\D/g, "");
}

export function isValidIndianPhone(input: string): boolean {
  const digits = cleanPhoneDigits(input);
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith("91")) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function normalizeWhatsAppDigits(raw: string): string {
  const digits = cleanPhoneDigits(raw);
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11) return digits;
  return "919820123456";
}

export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const number = normalizeWhatsAppDigits(rawNumber);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone: string): string {
  const digits = cleanPhoneDigits(phone);
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}
