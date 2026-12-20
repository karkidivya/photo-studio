// Studio details. Defaults live here; the admin panel (Studio details) overrides them from the database.

export const SETTING_FIELDS = [
  { key: "phone", label: "Phone (shown and dialled)", hint: "e.g. +977 984-3254838" },
  { key: "whatsapp", label: "WhatsApp number", hint: "Digits with country code, e.g. 9779843254838" },
  { key: "email", label: "Email", hint: "" },
  { key: "address", label: "Address", hint: "Street, area, city" },
  { key: "mapUrl", label: "Google Maps link", hint: "Optional: paste a share link from Google Maps" },
  { key: "facebook", label: "Facebook page link", hint: "" },
  { key: "instagram", label: "Instagram link", hint: "Leave empty to hide" },
  { key: "youtube", label: "YouTube link", hint: "Leave empty to hide" },
  { key: "tiktok", label: "TikTok link", hint: "" },
] as const;

export type SettingKey = (typeof SETTING_FIELDS)[number]["key"];
export type SiteSettings = Record<SettingKey, string>;

export const DEFAULT_SETTINGS: SiteSettings = {
  phone: "+977 984-3254838",
  whatsapp: "9779843254838",
  email: "sagar694studio@gmail.com",
  address: "Studio address, Nepal",
  mapUrl: "",
  facebook: "https://www.facebook.com/sagarartstudio",
  instagram: "",
  youtube: "",
  tiktok: "https://www.tiktok.com/@sagarart694",
};

export function makeSite(s: SiteSettings) {
  const digits = s.phone.replace(/[^\d+]/g, "");
  const wa = s.whatsapp.replace(/\D/g, "");
  const handle = s.tiktok.match(/@[\w.]+/)?.[0] ?? "TikTok";
  return {
    ...s,
    whatsapp: wa,
    name: "Sagar Art & Digital Studio",
    nameNe: "सागर आर्ट एण्ड डिजिटल स्टुडियो",
    phoneHref: digits ? `tel:${digits}` : "",
    tiktokHandle: handle,
    waLink: (text?: string) => (wa ? `https://wa.me/${wa}${text ? `?text=${encodeURIComponent(text)}` : ""}` : ""),
  };
}

export type Site = ReturnType<typeof makeSite>;
