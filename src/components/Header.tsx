"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

const nav = [
  { label: "Training & education", href: "/training" },
  { label: "Services", href: "/services" },
  { label: "Certification", href: "/certification" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const utility = [
  { label: "Verify certificate", href: "/verify", icon: "qr" as const },
  { label: "Login", href: "/login", icon: "user" as const },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-line bg-white">
      <div className="wrap flex flex-wrap items-center gap-4 py-3.5">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 hover:no-underline">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0b2545" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M8.5 12l2.5 2.5 4.5-5" stroke="#ff6a13" />
          </svg>
          <span className="font-display text-2xl font-extrabold tracking-tight text-navy">OSHEAN</span>
        </Link>

        <form action="/search" role="search" className="hidden min-h-12 flex-[1_1_320px] items-center gap-2.5 rounded-[10px] border border-line-2 bg-mist px-4 focus-within:border-navy md:flex">
          <Icon name="search" size={20} className="text-[#5b6770]" />
          <input name="q" type="search" aria-label="Search" placeholder="Search courses, services, standards…" className="min-w-0 flex-1 border-0 bg-transparent text-[15px] outline-none" />
        </form>

        <nav aria-label="Utility" className="ml-auto hidden items-center gap-1.5 text-sm font-medium lg:flex">
          {utility.map((u) => (
            <Link key={u.href} href={u.href} className="inline-flex min-h-11 items-center gap-1.5 px-2.5 !text-navy hover:no-underline hover:!text-rust">
              <Icon name={u.icon} size={18} />
              {u.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-lg border border-line-2 text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>

      <div className="bg-navy">
        <nav
          id="main-nav"
          aria-label="Main"
          className={`wrap flex-col gap-1 py-2 lg:flex lg:min-h-14 lg:flex-row lg:items-center lg:gap-x-0 lg:py-0 ${open ? "flex" : "hidden"}`}
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center gap-1.5 px-3 text-[15px] font-medium !text-white hover:no-underline hover:!text-brand"
            >
              {n.label}
            </Link>
          ))}
          <span className="hidden flex-1 lg:block" />
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-brand my-2 !min-h-[42px] self-start lg:my-0">
            Partner with us
          </Link>
        </nav>
      </div>
    </header>
  );
}
