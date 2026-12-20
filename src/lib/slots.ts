// Where uploaded photos can appear on the site. Shared by the admin and the public pages.

export type Slot = { id: string; name: string; hint: string; max: number; group: string };

export const RITES = [
  { id: "mangni", ne: "मगनी", t: "Mangni", d: "The engagement: rings, tika and the first family portraits." },
  { id: "mehendi", ne: "मेहेन्दी", t: "Mehendi", d: "Close-ups of henna, laughter and the bride's hands." },
  { id: "haldi", ne: "हल्दी", t: "Haldi", d: "Turmeric, marigolds and candid colour from the morning." },
  { id: "puja", ne: "घरको पूजा", t: "Puja at home", d: "Blessings and rituals with family before the big day." },
  { id: "bibaha", ne: "कन्यादान", t: "Bibaha & Kanyadan", d: "The sacred fire, the vows and every hand that gives a blessing." },
  { id: "sindoor", ne: "सिन्दूर र पोते", t: "Sindoor & Pote", d: "The moment that seals it — framed exactly as it happened." },
  { id: "bidaai", ne: "बिदाइ", t: "Bidaai", d: "The farewell: tender, emotional, unrepeatable." },
  { id: "reception", ne: "रिसेप्सन", t: "Reception", d: "Stage, lights, first dance and every guest who came." },
] as const;

export const SLOTS: Slot[] = [
  { id: "hero", group: "Home", name: "Hero frames", hint: "First photo goes in the big gold frame; the next three float behind it. Portrait photos work best.", max: 4 },
  { id: "services", group: "Home", name: "Service cards", hint: "In order: wedding photography, photo framing, wholesale, production.", max: 4 },
  { id: "gallery", group: "Gallery", name: "Memory ring", hint: "The 3D ring of photos. Up to 12.", max: 12 },
  ...RITES.map((r) => ({ id: `rite-${r.id}`, group: "Wedding ceremonies", name: r.t, hint: `Card for ${r.t}. One photo.`, max: 1 })),
  { id: "studio", group: "Frame studio", name: "Sample photos", hint: "Photos customers can try in the 3D frame studio. Up to 6.", max: 6 },
  { id: "wholesale", group: "Wholesale", name: "Wholesale photos", hint: "Two photos of frames or stock: back and front.", max: 2 },
  { id: "production", group: "Production", name: "Film strip", hint: "Stills from films and shoots for the moving film strip. Up to 12.", max: 12 },
];

export const slotById = (id: string) => SLOTS.find((s) => s.id === id);
