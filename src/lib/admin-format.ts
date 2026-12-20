const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

/** Date and time in Nepal time. */
export const nepalTime = (d: Date) => fmt.format(d);

/** WhatsApp number for a customer's phone as typed (assumes Nepal for 10-digit mobiles). */
export function waNumber(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10 && d.startsWith("9")) return `977${d}`;
  return d;
}
