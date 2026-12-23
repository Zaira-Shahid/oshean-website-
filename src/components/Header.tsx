"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { nav } from "@/data/nav";

const menuAccent: Record<string, string> = { About: "#5b6b7a", Training: "#f2b705", Qualifications: "#1f6fb2", Services: "#3fa7d6", "Industry solutions": "#2e9e5b", Resources: "#1f6fb2" };

export default function Header() {
  const [mobile, setMobile] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIdx(null);
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpenIdx(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const close = () => {
    setOpenIdx(null);
    setMobile(false);
  };

  return (
    <header className="relative z-40 border-b border-line bg-white" ref={root}>
      <div className="wrap flex flex-wrap items-center gap-4 py-3.5">
        <Link href="/" onClick={close} className="flex items-center gap-2.5 hover:no-underline">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0b2545" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M8.5 12l2.5 2.5 4.5-5" stroke="#ff6a13" />
          </svg>
          <span className="font-display text-2xl font-extrabold tracking-tight text-navy">OSHEAN</span>
        </Link>

        <form action="/search" role="search" className="hidden min-h-12 flex-[1_1_320px] items-center gap-2.5 rounded-[10px] border border-line-2 bg-mist px-4 focus-within:border-navy md:flex">
          <Icon name="search" size={20} className="text-[#5b6770]" />
          <input name="q" type="search" aria-label="Search" placeholder="Search courses, qualifications, services…" className="min-w-0 flex-1 border-0 bg-transparent text-[15px] outline-none" />
        </form>

        <div className="ml-auto hidden items-center gap-1 text-sm font-medium lg:flex">
          <Link href="/verify" className="inline-flex min-h-11 items-center gap-1.5 px-2.5 !text-navy hover:no-underline hover:!text-rust">
            <Icon name="qr" size={18} /> Verify certificate
          </Link>
          <Link href="/login" className="inline-flex min-h-11 items-center gap-1.5 px-2.5 !text-navy hover:no-underline hover:!text-rust">
            <Icon name="user" size={18} /> Login
          </Link>
          <span className="px-2.5 text-navy" aria-label="Language">
            <b>EN</b> | <span lang="ar">عربي</span>
          </span>
          <Link href="/contact#message" className="btn btn-brand !min-h-[42px]">Get a quote</Link>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-lg border border-line-2 text-navy lg:hidden"
          aria-expanded={mobile}
          aria-controls="main-nav"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => setMobile((v) => !v)}
        >
          <Icon name={mobile ? "close" : "menu"} size={22} />
        </button>
      </div>

      <div className="bg-navy">
        <nav id="main-nav" aria-label="Main" className={`wrap flex-col py-2 lg:flex lg:min-h-14 lg:flex-row lg:items-center lg:py-0 ${mobile ? "flex" : "hidden"}`}>
          {nav.map((n, i) =>
            n.groups ? (
              <div key={n.label} className="relative" onMouseEnter={() => window.matchMedia("(min-width:1024px)").matches && setOpenIdx(i)} onMouseLeave={() => window.matchMedia("(min-width:1024px)").matches && setOpenIdx(null)}>
                <button
                  type="button"
                  aria-expanded={openIdx === i}
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className={`inline-flex min-h-14 w-full items-center gap-1.5 border-b-[3px] px-3 text-[15px] hover:text-brand ${isActive(n.href) ? "border-brand font-bold text-white" : "border-transparent font-medium text-white"}`}
                >
                  {n.label}
                  <Icon name="chevron" size={14} className={openIdx === i ? "rotate-180" : ""} />
                </button>
                {openIdx === i && (() => {
                  const acc = menuAccent[n.label] ?? "#5b6b7a";
                  const count = n.groups.reduce((t, g) => t + g.links.length, 0);
                  return (
                    <div className={`z-50 overflow-hidden rounded-b-xl bg-white shadow-xl lg:absolute lg:left-0 lg:top-full lg:border lg:border-line ${n.groups.length > 1 ? "lg:min-w-[440px]" : "lg:min-w-[280px]"}`}>
                      <div className="flex items-center justify-between bg-navy px-4 py-2 text-white" style={{ borderBottom: `3px solid ${acc}` }}>
                        <span className="font-display text-sm font-bold">{n.label}</span>
                        <span className="text-[11px] text-[#9fb3c8]">{count} links</span>
                      </div>
                      <div className={`grid gap-x-4 p-3 ${n.groups.length > 1 ? "sm:grid-cols-2" : ""}`}>
                        {n.groups.map((g, gi) => (
                          <div key={gi}>
                            {g.title && <p className="m-0 px-3 pb-1 pt-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: acc }}>{g.title}</p>}
                            {g.links.map((l) => (
                              <Link key={l.label} href={l.href} onClick={close} className="flex items-start gap-2.5 rounded-md px-3 py-1.5 text-[14px] !text-navy hover:bg-mist hover:no-underline">
                                <span className="mt-2 size-1.5 flex-none rounded-full" style={{ background: acc }} />
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                      <Link href={n.href} onClick={close} className="link-arrow block border-t border-line px-6 py-2.5 text-sm">View all {n.label.toLowerCase()} →</Link>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <Link key={n.label} href={n.href} onClick={close} className={`inline-flex min-h-14 items-center border-b-[3px] px-3 text-[15px] !text-white hover:no-underline hover:!text-brand ${isActive(n.href) ? "border-brand font-bold" : "border-transparent font-medium"}`}>
                {n.label}
              </Link>
            ),
          )}
          <div className="mt-2 flex flex-col gap-1 border-t border-navy-2 pt-2 lg:hidden">
            <Link href="/verify" onClick={close} className="px-3 py-2 !text-white">Verify certificate</Link>
            <Link href="/login" onClick={close} className="px-3 py-2 !text-white">Login</Link>
            <Link href="/contact#message" onClick={close} className="btn btn-brand self-start">Get a quote</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
