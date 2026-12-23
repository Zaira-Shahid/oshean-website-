import Link from "next/link";
import Icon from "./Icon";
import Photo from "./Photo";

const chips = [
  { label: "Fire safety", href: "/services/fire-safety", bg: "#fde7e9", fg: "#8f1424" },
  { label: "ISO 45001", href: "/training/iso-45001", bg: "#e3eef8", fg: "#164f80" },
  { label: "Work at height", href: "/training/work-at-height", bg: "#fef3d2", fg: "#6b4e00" },
  { label: "Environment", href: "/services/environment", bg: "#e2f4ea", fg: "#1b6b3d" },
];

const modes = [
  { icon: "classroom", label: "Classroom" },
  { icon: "globe", label: "Online" },
  { icon: "building", label: "In-house" },
  { icon: "video", label: "Virtual" },
] as const;

const railIcons = [
  { name: "fire", bg: "#3a1420", fg: "#ff6b7d", title: "Fire safety" },
  { name: "leaf", bg: "#123a2a", fg: "#5fd394", title: "Environment" },
  { name: "cap", bg: "#3a3010", fg: "#ffd24d", title: "Training" },
  { name: "shield", bg: "#12345a", fg: "#7cc4e8", title: "Services" },
] as const;

export default function Hero() {
  return (
    <section id="top" className="bg-mist">
      <div className="wrap flex flex-wrap items-center gap-12 py-12 md:py-16">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className="eyebrow text-rust">People · Business · Environment</p>
          <h1 className="mb-5 font-display text-[38px] font-extrabold leading-[1.08] tracking-[-0.025em] text-navy md:text-[49px]">
            What do you want to learn or solve today?
          </h1>
          <p className="lead mb-7">
            Training, testing, inspection and HSE solutions for safer workplaces in Pakistan and worldwide.
          </p>

          <form
            role="search"
            action="/search"
            className="flex min-h-[60px] max-w-[560px] items-center gap-3 rounded-xl border-2 border-navy bg-white py-1 pl-[18px] pr-2 focus-within:ring-4 focus-within:ring-navy/15"
          >
            <Icon name="search" size={22} className="text-navy" />
            <label className="min-w-0 flex-1">
              <span className="sr-only">Search training and services</span>
              <input
                name="q"
                type="search"
                placeholder="e.g. fire safety, ISO 45001, work at height"
                className="w-full min-w-0 border-0 bg-transparent text-base outline-none"
              />
            </label>
            <button type="submit" className="btn btn-brand !min-h-[46px] border-0">
              Search
            </button>
          </form>

          <div className="mb-8 mt-4 flex flex-wrap gap-2">
            {chips.map((c) => (
              <Link key={c.href} href={c.href} style={{ background: c.bg, color: c.fg }} className="rounded-full px-3 py-1.5 text-[13px] font-medium hover:no-underline">
                {c.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/training" className="btn btn-navy">
              Explore training <Icon name="arrow" size={18} />
            </Link>
            <Link href="/qualifications" className="btn btn-outline">
              View qualifications
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#d5dde4] pt-6 text-sm font-medium text-[#3d4a55]">
            {modes.map((m) => (
              <li key={m.label} className="inline-flex items-center gap-2">
                <Icon name={m.icon} size={18} className="text-blue" />
                {m.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo collage */}
        <div className="relative aspect-square min-w-0 max-w-[620px] flex-[1_1_460px]">
          <div className="absolute right-0 top-0 h-[86%] w-[78%] overflow-hidden rounded-[32px] bg-navy">
            <div
              className="absolute bottom-0 right-0 h-3.5 w-full"
              style={{ background: "repeating-linear-gradient(-45deg,#ff6a13 0 14px,#0b2545 14px 28px)" }}
            />
            <div className="absolute right-[22px] top-6 flex flex-col gap-3">
              {railIcons.map((r) => (
                <span key={r.title} title={r.title} style={{ background: r.bg, color: r.fg }} className="flex size-11 items-center justify-center rounded-xl">
                  <Icon name={r.name} size={22} />
                </span>
              ))}
            </div>
          </div>

          <Photo
            alt="OSHEAN training session"
            brief="Video: live training"
            className="absolute left-0 top-[9%] flex w-[74%] items-end rounded-3xl border-[6px] border-white !bg-[#c9d8e5] pb-[22px] [aspect-ratio:4/3.2]"
          />
          <Link
            href="/training"
            aria-label="See training courses"
            className="absolute left-[31%] top-[31%] flex size-[72px] items-center justify-center rounded-full border-[6px] border-white bg-brand text-navy hover:no-underline"
          >
            <Icon name="play" size={26} />
          </Link>
          <Photo
            alt="Fire drill on site"
            brief="Photo: fire drill on site"
            className="absolute bottom-0 right-[4%] aspect-square w-[44%] rounded-3xl border-[6px] border-white !bg-[#d6e2ec]"
          />

          <div className="absolute -left-3 top-0 flex max-w-[62%] items-center gap-2.5 rounded-[14px] border border-line bg-white px-4 py-3">
            <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-[#fef3d2] text-[#8a6400]">
              <Icon name="calendar" size={20} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs text-[#5b6770]">Next session</span>
              <span className="text-sm font-semibold text-navy">Fire safety · [DATE]</span>
            </span>
          </div>
          <div className="absolute bottom-[7%] left-[4%] flex max-w-[48%] items-center gap-2.5 rounded-[14px] border border-line bg-white px-4 py-3">
            <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-[#e2f4ea] text-green-dark">
              <Icon name="verified" size={20} strokeWidth={2.2} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs text-[#5b6770]">Every certificate</span>
              <span className="text-sm font-semibold text-navy">QR-verified online</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
