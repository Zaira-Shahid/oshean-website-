import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { nav } from "@/data/nav";

export const metadata: Metadata = { title: "Navigation menus", description: "The OSHEAN main menu and its dropdowns." };

const accent: Record<string, string> = { About: "#5b6b7a", Training: "#f2b705", Qualifications: "#1f6fb2", Services: "#3fa7d6", "Industry solutions": "#2e9e5b", Resources: "#1f6fb2" };

export default function NavigationPage() {
  const menus = nav.filter((n) => n.groups);
  return (
    <section className="bg-mist">
      <div className="wrap py-12 md:py-16">
        <p className="eyebrow !text-rust">Navigation</p>
        <h1 className="mb-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-navy md:text-[44px]">Main menu and dropdowns</h1>
        <p className="mb-8 max-w-[640px] text-[15px] text-muted">Eight top-level items. Home and Contact open their pages; the other six open these short dropdowns.</p>

        <nav aria-label="Menu preview" className="mb-8 flex flex-wrap items-center gap-1 rounded-2xl bg-navy px-3 py-2">
          {nav.map((n, i) => (
            <Link
              key={n.label}
              href={n.href}
              className={`inline-flex min-h-11 items-center gap-1.5 border-b-[3px] px-3 text-[14px] !text-white hover:no-underline ${i === 0 ? "border-brand font-bold" : "border-transparent font-medium"}`}
            >
              {n.label}
              {n.groups && <Icon name="chevron" size={12} className="text-brand" />}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {menus.map((m) => {
            const idx = nav.indexOf(m) + 1;
            const acc = accent[m.label] ?? "#5b6b7a";
            const count = m.groups!.reduce((t, g) => t + g.links.length, 0);
            return (
              <div key={m.label} className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="flex items-center justify-between bg-navy px-4 py-3 text-white" style={{ borderBottom: `3px solid ${acc}` }}>
                  <span className="font-display text-[15px] font-bold">{idx} · {m.label}</span>
                  <span className="text-[11px] text-[#9fb3c8]">{count} links</span>
                </div>
                <div className={`grid gap-x-6 p-4 ${m.groups!.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {m.groups!.map((g, gi) => (
                    <ul key={gi} className="m-0 list-none p-0">
                      {g.title && <li className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted">{g.title}</li>}
                      {g.links.map((l) => (
                        <li key={l.label} className="flex items-start gap-2.5 py-1.5 text-[13px] text-navy">
                          <span className="mt-1.5 size-1.5 flex-none rounded-full" style={{ background: acc }} />
                          <Link href={l.href} className="!text-navy hover:no-underline hover:!text-rust">{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="rounded-xl border border-dashed border-line-2 bg-white p-4">
            <h2 className="mb-1 font-display text-[15px] font-bold text-navy">1 · Home and 8 · Contact</h2>
            <p className="m-0 text-[13px] text-muted">No dropdown. Each opens its own page. Get a quote sits in the top bar.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
