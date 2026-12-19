// Studio details shown across the site.
// TODO: replace the sample phone, WhatsApp number and address with the studio's own.
export const site = {
  name: "Sagar Art & Digital Studio",
  nameNe: "सागर आर्ट एण्ड डिजिटल स्टुडियो",
  tagline: "Wedding photography · Frames · Films",
  tiktok: "https://www.tiktok.com/@sagarart694",
  tiktokHandle: "@sagarart694",
  // Sample values — replace before launch.
  phone: "+977 98XXXXXXXX",
  // Digits only, with country code, e.g. "9779812345678". Leave empty to show the copy-to-clipboard fallback.
  whatsapp: "",
  address: "Studio address, Nepal",
  // Social profiles — add the studio's links; empty ones are hidden from the floating icons.
  facebook: "",
  instagram: "",
  youtube: "",
};

export const whatsappLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";
