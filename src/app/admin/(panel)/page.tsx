import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { nepalTime } from "@/lib/admin-format";
import { SLOTS } from "@/lib/slots";

export default async function Dashboard() {
  const d = db();
  const [[newQ], [allQ], [booked], [pics], recent, slotRows] = await Promise.all([
    d.select({ n: count() }).from(schema.enquiries).where(eq(schema.enquiries.status, "new")),
    d.select({ n: count() }).from(schema.enquiries),
    d.select({ n: count() }).from(schema.enquiries).where(eq(schema.enquiries.status, "booked")),
    d.select({ n: count() }).from(schema.photos),
    d.select().from(schema.enquiries).orderBy(desc(schema.enquiries.createdAt)).limit(5),
    d.selectDistinct({ slot: schema.photos.slot }).from(schema.photos),
  ]);
  const filled = new Set(slotRows.map((r) => r.slot));
  const sample = SLOTS.filter((s) => !filled.has(s.id));

  const stats = [
    { label: "New enquiries", n: newQ.n, href: "/admin/enquiries?status=new", hot: newQ.n > 0 },
    { label: "All enquiries", n: allQ.n, href: "/admin/enquiries" },
    { label: "Booked", n: booked.n, href: "/admin/enquiries?status=booked" },
    { label: "Photos uploaded", n: pics.n, href: "/admin/photos" },
  ];

  return (
    <div className="space-y-10">
      <h1 className="font-display text-[40px] leading-tight">Namaste</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`rounded-[8px] border p-5 transition hover:shadow-md ${s.hot ? "border-sindoor bg-sindoor text-white" : "border-ink/10 bg-white"}`}>
            <p className="text-[40px] font-light leading-none tabular-nums">{s.n}</p>
            <p className={`mt-2 text-[14.5px] ${s.hot ? "text-white/85" : "text-ink/60"}`}>{s.label}</p>
          </Link>
        ))}
      </div>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="font-display text-[28px]">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="text-[15px] text-sindoor hover:underline">
            See all →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="rounded-[8px] border border-dashed border-ink/20 bg-white p-6 text-ink/60">
            No enquiries yet. When someone fills in the contact form on the website, it appears here.
          </p>
        ) : (
          <ul className="divide-y divide-ink/10 overflow-hidden rounded-[8px] border border-ink/10 bg-white">
            {recent.map((e) => (
              <li key={e.id}>
                <Link href={`/admin/enquiries#e${e.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 hover:bg-ivory">
                  <span className="font-medium">{e.name}</span>
                  <span className="text-[14.5px] text-ink/60">{e.type}</span>
                  {e.status === "new" && <span className="rounded-full bg-sindoor px-2 py-0.5 text-[12px] text-white">New</span>}
                  <span className="ml-auto text-[13.5px] text-ink/50">{nepalTime(e.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {sample.length > 0 && (
        <section className="rounded-[8px] border border-gold/50 bg-white p-6">
          <h2 className="font-display text-[26px]">Sections still showing sample photos</h2>
          <p className="mt-1 text-[15px] text-ink/60">Upload the studio&apos;s own photos to replace these.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {sample.map((s) => (
              <Link key={s.id} href={`/admin/photos#${s.id}`} className="rounded-full border border-ink/15 px-3 py-1.5 text-[14px] hover:border-sindoor hover:text-sindoor">
                {s.group === "Wedding ceremonies" ? `Ceremony: ${s.name}` : s.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
