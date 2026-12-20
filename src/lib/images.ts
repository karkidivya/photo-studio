// Placeholder photography pulled from Unsplash and Pexels (free licences).
// Swap these for the studio's own photos when they are ready.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// JPEG URLs for WebGL textures (served with CORS headers).
export const tex = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?fm=jpg&fit=crop&w=${w}&q=80`;

export const ids = {
  bride: "1617627143750-d86bc21e42bb",
  handsRed: "1542042161784-26ab9e041e89",
  mehendi: "1525135850648-b42365991054",
  ritual: "1597157639073-69284dc0fdaf",
  mandap: "1587271407850-8d438ca9fdf2",
  rings: "1465495976277-4387d4b0b4c6",
  bouquet: "1519741497674-611481863552",
  walk: "1532712938310-34cb3982ef74",
  couple: "1621621667797-e06afc217fb0",
  saree: "1610030469983-98e550d6193c",
  sareeTwo: "1610030469668-8e9f641aaf27",
  marigoldField: "1530103043960-ef38714abb15",
  boudha: "1605640840605-14ac1855827b",
  himalaya: "1544735716-392fe2489ffa",
  peaks: "1585409677983-0f6c41ca9c3b",
  frameWall: "1513519245088-0e12902e5a38",
  frameRoom: "1558882224-dda166733046",
  polaroids: "1595981234058-a9302fb97229",
  camera: "1516035069371-29a1b244cc32",
  clapper: "1485846234645-a62644f84728",
  projector: "1478720568477-152d9b164e26",
} as const;

export type PhotoKey = keyof typeof ids;
export const img = (k: PhotoKey, w?: number) => u(ids[k], w);

export const pexelsCeremony =
  "https://images.pexels.com/photos/33656188/pexels-photo-33656188.jpeg?auto=compress&cs=tinysrgb&w=1600";

/** A photo as the public site uses it: `src` for <Image>, `tex` for WebGL textures. */
export type Photo = { src: string; tex: string; title: string };

const ph = (k: PhotoKey, title: string, texW = 900): Photo => ({ src: img(k, 1600), tex: tex(ids[k], texW), title });

/** Sample photos used for any section that has no uploads yet. */
export const DEFAULT_PHOTOS: Record<string, Photo[]> = {
  hero: [ph("bride", "Bridal portrait"), ph("handsRed", "Sindoor and bangles", 700), ph("boudha", "Boudhanath", 700), ph("mehendi", "Mehendi", 700)],
  services: [ph("handsRed", "Wedding photography"), ph("frameWall", "Photo framing"), ph("frameRoom", "Frame wholesale"), ph("clapper", "Production house")],
  gallery: [
    ph("bride", "Bridal portrait", 640),
    ph("handsRed", "Sindoor and bangles", 640),
    ph("mehendi", "Mehendi", 640),
    ph("ritual", "Kanyadan", 640),
    ph("mandap", "Reception stage", 640),
    ph("saree", "Studio portrait", 640),
    ph("rings", "Mangni rings", 640),
    ph("boudha", "Boudhanath, Kathmandu", 640),
    ph("couple", "Pre-wedding", 640),
    ph("peaks", "Himalayan sunset", 640),
  ],
  "rite-mangni": [ph("rings", "Mangni")],
  "rite-mehendi": [ph("mehendi", "Mehendi")],
  "rite-haldi": [ph("marigoldField", "Haldi")],
  "rite-puja": [{ src: pexelsCeremony, tex: pexelsCeremony, title: "Puja at home" }],
  "rite-bibaha": [ph("ritual", "Bibaha & Kanyadan")],
  "rite-sindoor": [ph("handsRed", "Sindoor & Pote")],
  "rite-bidaai": [ph("walk", "Bidaai")],
  "rite-reception": [ph("mandap", "Reception")],
  studio: [ph("bride", "Bride", 1000), ph("handsRed", "Hands", 1000), ph("saree", "Portrait", 1000), ph("boudha", "Boudhanath", 1000), ph("couple", "Couple", 1000), ph("himalaya", "Himalaya", 1000)],
  wholesale: [ph("frameWall", "A wall of assorted photo frames"), ph("polaroids", "Printed photos ready to frame")],
  production: (["bouquet", "mandap", "himalaya", "walk", "camera", "saree", "boudha", "projector", "couple", "clapper", "peaks", "sareeTwo"] as PhotoKey[]).map((k) => ph(k, "")),
};
