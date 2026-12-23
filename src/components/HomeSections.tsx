import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import Photo from "./Photo";

const display = "font-display";

function Head({ eyebrow, title, lead, action, tone = "navy" }: { eyebrow: string; title: string; lead?: string; action?: React.ReactNode; tone?: "navy" | "white" }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-14 gap-y-4">
      <div className="min-w-0 flex-[1_1_420px]">
        <p className={`eyebrow ${tone === "white" ? "text-sky-text" : "text-[#8a6400]"}`}>{eyebrow}</p>
        <h2 className={`h2 ${tone === "white" ? "!text-white" : ""}`}>{title}</h2>
      </div>
      {lead && <p className={`m-0 min-w-0 flex-[1_1_320px] text-[16px] leading-relaxed ${tone === "white" ? "text-[#c5d2de]" : "text-muted"}`}>{lead}</p>}
      {action}
    </div>
  );
}

/* ---------- Seven training areas ---------- */
const areas: { title: string; text: string; icon: IconName; bg: string; top: string; iconBg: string; fg: string }[] = [
  { title: "Occupational health & safety", text: "Risk assessment, work at height, confined space and more.", icon: "helmet", bg: "#eaf2fb", top: "#1f6fb2", iconBg: "#1f6fb2", fg: "#164f80" },
  { title: "Environment & sustainability", text: "Environmental awareness, waste, ISO 14001 and carbon basics.", icon: "leaf", bg: "#e8f5ee", top: "#2e9e5b", iconBg: "#2e9e5b", fg: "#1b6b3d" },
  { title: "Fire safety & emergency", text: "Fire prevention, extinguishers, fire wardens and evacuation.", icon: "fire", bg: "#fdeef0", top: "#d7263d", iconBg: "#d7263d", fg: "#8f1424" },
  { title: "First aid & medical response", text: "First aid, CPR and responding to workplace injuries.", icon: "pulse", bg: "#e6f5f3", top: "#1b8a8a", iconBg: "#1b8a8a", fg: "#0f5d5d" },
  { title: "Competency skills-based training", text: "Fire watcher, hole watcher, gas tester, forklift operator.", icon: "hook", bg: "#fff8e4", top: "#f2b705", iconBg: "#f2b705", fg: "#6b4e00" },
  { title: "Laws & regulations", text: "Pakistan HSE laws, international conventions and standards.", icon: "file", bg: "#eef1f6", top: "#0b2545", iconBg: "#0b2545", fg: "#0b2545" },
  { title: "Soft skills & HR", text: "Leadership, communication and safety culture for teams.", icon: "people", bg: "#e9f4fb", top: "#3fa7d6", iconBg: "#3fa7d6", fg: "#0e5e86" },
];

export function TrainingAreas() {
  return (
    <section id="training" className="bg-white">
      <div className="wrap py-16 md:py-20">
        <Head eyebrow="Explore our training" title="Seven training areas, one standard of quality" lead="Short courses and full programmes for workers, supervisors and managers." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <Link key={a.title} href="/training#areas" className="flex flex-col gap-2.5 rounded-xl border-t-4 p-5 hover:no-underline hover:shadow-md" style={{ background: a.bg, borderColor: a.top }}>
              <span className="flex size-11 items-center justify-center rounded-lg text-white" style={{ background: a.iconBg }}><Icon name={a.icon} size={22} /></span>
              <h3 className={`${display} m-0 text-lg font-bold leading-tight text-navy`}>{a.title}</h3>
              <p className="m-0 text-[14px] leading-snug text-muted">{a.text}</p>
              <span className="mt-auto pt-1 text-sm font-semibold" style={{ color: a.fg }}>View courses →</span>
            </Link>
          ))}
          <div className="flex flex-col gap-3 rounded-xl bg-navy p-6 text-white">
            <h3 className={`${display} m-0 text-xl font-bold`}>Not sure where to start?</h3>
            <p className="m-0 text-sm text-[#c5d2de]">Tell us your role and site. We’ll suggest the right course.</p>
            <Link href="/contact#message" className="btn btn-brand mt-auto self-start">Get advice</Link>
          </div>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl bg-mist px-4 py-4">
            <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.12em] text-muted">Training methods</span>
            {([["Online", "globe"], ["Virtual", "video"], ["In-house", "building"], ["Classroom", "people"]] as [string, IconName][]).map(([l, ic]) => (
              <Link key={l} href="/training#methods" className="inline-flex items-center gap-1.5 text-[13px] font-semibold !text-navy hover:no-underline"><span className="flex size-8 items-center justify-center rounded-lg bg-[#e3eef8] text-blue-dark"><Icon name={ic} size={18} /></span>{l}</Link>
            ))}
          </div>
          <Link href="/training#calendar" className="flex items-center gap-3 rounded-xl border border-[#f5de95] bg-[#fffaeb] p-5 hover:no-underline"><span className="flex size-10 flex-none items-center justify-center rounded-lg bg-amber text-navy"><Icon name="calendar" size={20} /></span><span><b className="block text-navy">Training calendar</b><span className="text-[13px] text-muted">Upcoming dates and seats</span></span></Link>
          <Link href="/training#assessment" className="flex items-center gap-3 rounded-xl border border-[#bfe3cd] bg-[#eef8f1] p-5 hover:no-underline"><span className="flex size-10 flex-none items-center justify-center rounded-lg bg-green text-white"><Icon name="clipboard" size={20} /></span><span><b className="block text-navy">Training assessment</b><span className="text-[13px] text-muted">Online tests and practicals</span></span></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services (five) + specialist services ---------- */
const svc: { t: string; d: string; ic: IconName; c: string; bg: string; bd: string; fg: string }[] = [
  { t: "Testing", d: "Laboratory, material, environmental and industrial testing.", ic: "flask", c: "#3fa7d6", bg: "#eef8fd", bd: "#c6e6f5", fg: "#0e5e86" },
  { t: "Inspection", d: "Workplace, equipment, machinery and safety inspections.", ic: "inspect", c: "#1f6fb2", bg: "#eef4fb", bd: "#c9dcef", fg: "#164f80" },
  { t: "Auditing", d: "QHSSE, ISO, compliance and supplier audits; gap assessments.", ic: "clipboard", c: "#0b2545", bg: "#eef1f6", bd: "#cdd5e1", fg: "#0b2545" },
  { t: "Consulting", d: "ISO 9001, 14001 and 45001 systems, policies and readiness.", ic: "chat", c: "#ff6a13", bg: "#fff4ec", bd: "#fbd3b9", fg: "#b4430a" },
  { t: "Assurance", d: "Independent checks of HSE, ESG and supplier performance.", ic: "verified", c: "#5b6770", bg: "#f2f4f6", bd: "#d5dbe0", fg: "#3d4a55" },
];

export function HomeServices() {
  return (
    <section id="services" className="bg-white">
      <div className="wrap pb-16 pt-4 md:pb-[88px]">
        <Head eyebrow="Our services" title="Testing, inspection, auditing, consulting, assurance" lead="One partner for quality, safety and compliance — on site and in the lab." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {svc.map((s) => (
            <Link key={s.t} href={`/services#${s.t.toLowerCase()}`} className="flex flex-col gap-2.5 rounded-xl border border-t-4 p-5 hover:no-underline hover:shadow-md" style={{ background: s.bg, borderColor: s.bd, borderTopColor: s.c }}>
              <span className="flex size-11 items-center justify-center rounded-lg text-white" style={{ background: s.c }}><Icon name={s.ic} size={22} /></span>
              <h3 className={`${display} m-0 text-lg font-bold text-navy`}>{s.t}</h3>
              <p className="m-0 text-[14px] leading-snug text-muted">{s.d}</p>
              <span className="mt-auto pt-1 text-sm font-semibold" style={{ color: s.fg }}>Learn more →</span>
            </Link>
          ))}
        </div>
        <p className="mb-3 mt-10 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Specialist services</p>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { t: "Fire safety services", d: "From the extinguisher on the wall to the plan on the day.", tags: ["Inspection", "Installation", "Maintenance", "Emergency plans"], cta: "Explore fire safety →", href: "/services/fire-safety", ic: "fire" as IconName, c: "#d7263d", bg: "#fff1f3", fg: "#8f1424" },
            { t: "Environmental services", d: "Meet environmental rules today and plan for a lower-carbon tomorrow.", tags: ["Compliance", "Waste management", "Carbon footprint", "ISO 14001"], cta: "Explore environment →", href: "/services/environment", ic: "leaf" as IconName, c: "#2e9e5b", bg: "#eef8f1", fg: "#1b6b3d" },
          ].map((f) => (
            <div key={f.t} className="flex gap-5 rounded-xl p-6" style={{ background: f.bg, borderLeft: `5px solid ${f.c}` }}>
              <span className="flex size-14 flex-none items-center justify-center rounded-xl text-white" style={{ background: f.c }}><Icon name={f.ic} size={26} /></span>
              <div>
                <h3 className={`${display} m-0 text-xl font-bold text-navy`}>{f.t}</h3>
                <p className="mb-3 mt-1 text-[14px] text-muted">{f.d}</p>
                <div className="mb-3 flex flex-wrap gap-2">{f.tags.map((t) => <span key={t} className="rounded-full border bg-white px-3 py-1 text-xs" style={{ borderColor: f.c, color: f.fg }}>{t}</span>)}</div>
                <Link href={f.href} className="text-sm font-semibold" style={{ color: f.fg }}>{f.cta}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Industry solutions band ---------- */
export function IndustrySolutionsBand() {
  const cards: [string, string, IconName, string, string][] = [
    ["Manpower supply", "Trained HSE officers, fire watchers, gas testers and site safety staff.", "people", "bg-amber text-navy", "/industries#manpower"],
    ["Outsourcing", "Your HSE function run by our team — on site, on contract.", "swap", "bg-blue text-white", "/industries#outsourcing"],
    ["HSE equipment supply", "PPE, fire equipment, signage and safety kits.", "box", "bg-[#5b6770] text-white", "/industries#equipment"],
    ["Corporate training solutions", "Programmes built around your sites, shifts and risks.", "building", "bg-green text-white", "/training#organisations"],
  ];
  return (
    <section className="bg-navy dots text-white">
      <div className="wrap flex flex-wrap items-center gap-12 py-16 md:py-20">
        <div className="min-w-0 flex-[1_1_360px]">
          <p className="eyebrow text-[#ff8a45]">Industry solutions</p>
          <h2 className="h2 mb-4 !text-white">People, equipment and support for your site</h2>
          <p className="mb-7 text-[17px] leading-relaxed text-[#c5d2de]">Beyond training and inspection — we supply the people and kit your operation needs.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/industries#discuss" className="btn btn-brand">Discuss your project</Link>
            <Link href="/industries" className="btn btn-ghost">Industries we serve</Link>
          </div>
        </div>
        <div className="grid min-w-0 flex-[1_1_480px] gap-4 sm:grid-cols-2">
          {cards.map(([t, d, ic, c, h]) => (
            <Link key={t} href={h} className="flex gap-3 rounded-xl border border-[#1d416f] bg-navy-2 p-5 hover:no-underline">
              <span className={`flex size-10 flex-none items-center justify-center rounded-lg ${c}`}><Icon name={ic} size={20} /></span>
              <span><b className={`${display} block text-white`}>{t}</b><span className="text-[13px] leading-snug text-[#c5d2de]">{d}</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why choose us ---------- */
export function WhyChoose() {
  const items: [string, string, IconName][] = [
    ["Internationally aligned", "Built on ISO standards and ILO guidance.", "globe"],
    ["Practical, site-based", "Hands-on training that works on real sites.", "helmet"],
    ["Training plus TIC", "Learn, test, inspect and audit with one partner.", "box"],
    ["Verified certificates", "Every certificate can be checked online by QR.", "qr"],
    ["Tailored to your risks", "Programmes shaped around your industry.", "gauge"],
    ["Pakistan and beyond", "Local teams, international outlook.", "building"],
  ];
  return (
    <section className="bg-mist">
      <div className="wrap flex flex-wrap items-center gap-12 py-16 md:py-20">
        <div className="relative min-w-0 flex-[1_1_340px]">
          <Photo alt="OSHEAN trainer on site" brief="Real photo: OSHEAN trainer on site" className="w-full rounded-2xl [aspect-ratio:4/5]" />
          <span className="absolute -bottom-3 left-6 rounded-lg border-b-4 border-brand bg-navy px-5 py-3 text-sm font-bold text-white">People · Business · Environment</span>
        </div>
        <div className="min-w-0 flex-[2_1_520px]">
          <p className="eyebrow text-rust">Why choose us</p>
          <h2 className="h2 mb-8">Safety you can trust, skills you can use</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map(([t, d, ic]) => (
              <div key={t} className="flex gap-3 rounded-xl border border-line bg-white p-4">
                <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-[#ffe9dc] text-rust"><Icon name={ic} size={20} /></span>
                <span><b className="block text-[15px] text-navy">{t}</b><span className="text-[13px] leading-snug text-muted">{d}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Accreditations ---------- */
export function Accreditations() {
  return (
    <section className="bg-white">
      <div className="wrap py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-blue-dark">Our accreditations &amp; partnerships</p>
            <h2 className="h2">Recognised. Registered. Connected.</h2>
          </div>
          <Link href="/about#accreditations" className="link-arrow">See all accreditations →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {["SECP registration logo", "Accreditation logo", "Training approval logo", "Awarding body logo", "Academic partner logo", "Industry partner logo"].map((l) => (
            <span key={l} className="flex h-20 items-center justify-center rounded-xl border border-line bg-mist p-2 text-center text-xs text-muted shadow-soft">{l}</span>
          ))}
        </div>
        <p className="mb-0 mt-4 text-[13px] text-muted">Each logo appears only with written approval from the body it belongs to.</p>
      </div>
    </section>
  );
}
