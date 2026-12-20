import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { logout } from "../actions";
import AdminNav from "./AdminNav";

export const metadata: Metadata = { title: "Admin · Sagar Art Studio", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [{ n }] = await db().select({ n: count() }).from(schema.enquiries).where(eq(schema.enquiries.status, "new"));

  return (
    <div className="admin-root min-h-screen bg-ivory text-ink">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/95">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 md:px-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/brand/logo-light.png" alt="Sagar Art Studio" width={844} height={488} className="h-11 w-auto" />
            <span className="font-display text-[20px] max-sm:hidden">Admin</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <a href="/" target="_blank" className="rounded-full px-3 py-2 text-[14.5px] text-ink/70 hover:text-sindoor">
              View site ↗
            </a>
            <form action={logout}>
              <button className="rounded-full border border-ink/15 px-4 py-2 text-[14.5px] hover:border-ink/40">Log out</button>
            </form>
          </div>
          <AdminNav newCount={n} />
        </div>
      </header>
      <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-6 md:py-10">{children}</main>
    </div>
  );
}
