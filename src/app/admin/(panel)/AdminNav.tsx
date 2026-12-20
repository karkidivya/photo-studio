"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/settings", label: "Studio details" },
];

export default function AdminNav({ newCount }: { newCount: number }) {
  const path = usePathname();
  return (
    <nav className="no-scrollbar -mx-1 flex w-full gap-1 overflow-x-auto">
      {LINKS.map((l) => {
        const on = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`flex min-h-[40px] flex-none items-center gap-2 rounded-full px-4 text-[15px] transition ${
              on ? "bg-ink text-ivory" : "text-ink/75 hover:bg-ink/5"
            }`}
          >
            {l.label}
            {l.label === "Enquiries" && newCount > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-sindoor px-1.5 text-[12px] font-medium text-white">{newCount}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
