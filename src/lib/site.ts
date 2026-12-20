// Studio details shown across the site.
// TODO: replace the sample phone, WhatsApp number and address with the studio's own.
export const site = {
  name: "Sagar Art & Digital Studio",
  nameNe: "सागर आर्ट एण्ड डिजिटल स्टुडियो",
  tagline: "Wedding photography · Frames · Films",
  tiktok: "https://www.tiktok.com/@sagarart694",
  tiktokHandle: "@sagarart694",
  phone: "+977 984-3254838",
  phoneHref: "tel:+9779843254838",
  // Digits only, with country code.
  whatsapp: "9779843254838",
  email: "sagar694studio@gmail.com",
  // TODO: replace with the studio's address.
  address: "Studio address, Nepal",
  // Social profiles — add the studio's links; empty ones are hidden from the floating icons.
  facebook: "https://www.facebook.com/sagarartstudio",
  instagram: "",
  youtube: "",
};

export const whatsappLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";
