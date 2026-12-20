import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { STATUSES } from "@/lib/enquiry-types";
import { nepalTime, waNumber } from "@/lib/admin-format";
import { deleteEnquiry, saveEnquiryNotes, setEnquiryStatus } from "../../actions";
import ConfirmButton from "../ConfirmButton";

const TONE: Record<string, string> = {
  new: "bg-sindoor text-white",
  replied: "bg-marigold/20 text-[#8a5300]",
  booked: "bg-emerald-100 text-emerald-800",
  closed: "bg-ink/10 text-ink/60",
};

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const filter = STATUSES.some((s) => s.id === status) ? status : undefined;
  const d = db();
  const [rows, counts] = await Promise.all([
    d
      .select()
      .from(schema.enquiries)
      .where(filter ? eq(schema.enquiries.status, filter) : undefined)
      .orderBy(desc(schema.enquiries.createdAt))
      .limit(300),
    d.select({ status: schema.enquiries.status, n: count() }).from(schema.enquiries).groupBy(schema.enquiries.status),
  ]);
  const n = (s?: string) => (s ? counts.find((c) => c.status === s)?.n ?? 0 : counts.reduce((a, c) => a + c.n, 0));

  return (
    <div>
      <h1 className="font-display text-[40px] leading-tight">Enquiries</h1>
      <p className="mt-1 text-[15px] text-ink/60">Every message sent from the website&apos;s contact form, newest first.</p>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
        {[{ id: undefined, label: "All" }, ...STATUSES].map((s) => (
          <Link
            key={s.label}
            href={s.id ? `/admin/enquiries?status=${s.id}` : "/admin/enquiries"}
            className={`flex min-h-[40px] flex-none items-center gap-2 rounded-full border px-4 text-[14.5px] ${
              filter === s.id ? "border-ink bg-ink text-ivory" : "border-ink/15 bg-white hover:border-ink/40"
            }`}
          >
            {s.label} <span className="opacity-60">{n(s.id)}</span>
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-[8px] border border-dashed border-ink/20 bg-white p-6 text-ink/60">Nothing here yet.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((e) => {
            const wa = waNumber(e.phone);
            const reply = `Namaste ${e.name}, thank you for contacting Sagar Art & Digital Studio about ${e.type.toLowerCase()}. `;
            return (
              <li key={e.id} id={`e${e.id}`} className="scroll-mt-32 rounded-[8px] border border-ink/10 bg-white p-5 md:p-6">
                <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
                  <div className="min-w-0">
                    <p className="text-[19px] font-medium">{e.name}</p>
                    <p className="text-[14.5px] text-ink/60">
                      {e.type} · {nepalTime(e.createdAt)}
                    </p>
                  </div>
                  <span className={`ml-auto rounded-full px-3 py-1 text-[13px] font-medium ${TONE[e.status] ?? TONE.closed}`}>
                    {STATUSES.find((s) => s.id === e.status)?.label ?? e.status}
                  </span>
                </div>

                <dl className="mt-4 grid gap-x-8 gap-y-1.5 text-[15px] sm:grid-cols-[auto_1fr]">
                  <dt className="text-ink/50">Phone</dt>
                  <dd className="break-words">{e.phone}</dd>
                  {e.date && (
                    <>
                      <dt className="text-ink/50">Date</dt>
                      <dd>{e.date}</dd>
                    </>
                  )}
                  {e.venue && (
                    <>
                      <dt className="text-ink/50">Venue</dt>
                      <dd className="break-words">{e.venue}</dd>
                    </>
                  )}
                  {e.message && (
                    <>
                      <dt className="text-ink/50">Details</dt>
                      <dd className="whitespace-pre-wrap break-words">{e.message}</dd>
                    </>
                  )}
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {wa && (
                    <a href={`https://wa.me/${wa}?text=${encodeURIComponent(reply)}`} target="_blank" rel="noopener" className="btn !min-h-[44px] bg-[#25d366] !px-4 text-white">
                      Reply on WhatsApp
                    </a>
                  )}
                  <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className="btn btn-dark !min-h-[44px] !px-4">
                    Call
                  </a>
                  <span className="mx-1 hidden w-px bg-ink/10 sm:block" />
                  {STATUSES.filter((s) => s.id !== e.status).map((s) => (
                    <form key={s.id} action={setEnquiryStatus.bind(null, e.id, s.id)}>
                      <button className="min-h-[44px] rounded-full border border-ink/15 px-4 text-[14.5px] hover:border-ink/40">Mark {s.label.toLowerCase()}</button>
                    </form>
                  ))}
                </div>

                <details className="mt-4 group" open={!!e.notes}>
                  <summary className="cursor-pointer text-[14.5px] text-ink/60 hover:text-ink">Notes {e.notes ? "" : "(add)"}</summary>
                  <form action={saveEnquiryNotes.bind(null, e.id)} className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start">
                    <textarea
                      id={`notes-${e.id}`}
                      name="notes"
                      defaultValue={e.notes ?? ""}
                      rows={2}
                      placeholder="Quoted price, advance paid, follow-up date…"
                      className="w-full rounded-[4px] border border-ink/15 px-3 py-2.5 text-[16px] outline-none focus:border-sindoor"
                    />
                    <button className="min-h-[44px] flex-none rounded-full border border-ink/15 px-4 text-[14.5px] hover:border-ink/40">Save notes</button>
                  </form>
                </details>

                <form action={deleteEnquiry.bind(null, e.id)} className="mt-3 text-right">
                  <ConfirmButton message={`Delete the enquiry from ${e.name}?`} className="text-[13.5px] text-ink/45 hover:text-sindoor">
                    Delete
                  </ConfirmButton>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
