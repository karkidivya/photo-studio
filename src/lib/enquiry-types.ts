export const TYPES = ["Wedding photography", "Photo framing", "Wholesale frames", "Production project"] as const;
export type EnquiryType = (typeof TYPES)[number];

export const STATUSES = [
  { id: "new", label: "New" },
  { id: "replied", label: "Replied" },
  { id: "booked", label: "Booked" },
  { id: "closed", label: "Closed" },
] as const;
