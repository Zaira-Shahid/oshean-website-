import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import { Eyebrow, Placeholder } from "./Blocks";

function Crumb({ here, dark = false }: { here: string; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-5 text-[13px] ${dark ? "text-[#c5d2de]" : "text-muted"}`}>
      <Link href="/" className={dark ? "!text-[#c5d2de]" : "!text-muted"}>Home</Link> / <b className={dark ? "text-white" : "text-navy"}>{here}</b>
    </nav>
  );
}

function Stats({ items, border, dark }: { items: [string, string][]; border: string; dark: boolean }) {
  return (
    <dl className="m-0 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
      {items.map(([n, l]) => (
        <div key={l} className="border-l-2 pl-3" style={{ borderColor: border }}>
          <dt className={`font-display text-2xl font-extrabold ${dark ? "text-white" : "text-navy"}`}>{n}</dt>
          <dd className={`m-0 text-[13px] leading-tight ${dark ? "text-[#9fb3c8]" : "text-muted"}`}>{l}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Qualifications: navy, blue accent, certificate card ---------- */
export function QualificationsHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="arcs absolute inset-0" />
      <div className="wrap relative flex flex-wrap items-center gap-10 py-12 md:py-14">
        <div className="min-w-0 flex-[1_1_460px]">
          <Crumb here="Qualifications" dark />
          <span className="pill mb-5 bg-blue text-white"><Icon name="cap" size={14} /> Professional qualifications</span>
          <h1 className="mb-5 max-w-xl font-display text-[38px] font-extrabold leading-[1.05] tracking-tight md:text-[54px]">
            Qualifications that <span className="text-sky-text">carry weight</span> — on site and on paper.
          </h1>
          <p className="mb-7 max-w-lg text-[17px] leading-relaxed text-[#c5d2de]">From a one-day Award to a Masters. Four clear levels in health &amp; safety, environment and fire safety — each assessed properly and verifiable by any employer.</p>
          <div className="mb-10 flex flex-wrap gap-3">
            <Link href="#pathway" className="btn btn-brand">Find your level <Icon name="arrow" size={16} /></Link>
            <Link href="/contact#message" className="btn btn-ghost"><Icon name="file" size={16} /> Download prospectus</Link>
          </div>
          <Stats dark border="#1f6fb2" items={[["4", "qualification levels"], ["3", "subject areas"], ["QR", "verified certificates"], ["PK +", "international learners"]]} />
        </div>
        <div className="flex min-w-0 flex-[1_1_380px] justify-center">
          <div className="relative w-full max-w-[440px]">
            <div className="absolute -right-3 top-3 h-full w-full rotate-[4deg] rounded-2xl bg-blue" />
            <div className="relative -rotate-2 rounded-2xl border-[3px] border-white bg-[#fffdf8] p-7 text-center text-ink shadow-2xl">
              <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-full bg-navy text-brand"><Icon name="shield" size={28} /></div>
              <p className="m-0 text-[13px] font-bold tracking-[0.35em] text-navy">OSHEAN</p>
              <p className="mb-4 text-[10px] tracking-[0.25em] text-muted">CERTIFICATE OF ACHIEVEMENT</p>
              <p className="m-0 text-xs text-muted">This certifies that</p>
              <p className="my-1 border-b border-line pb-2 font-display text-2xl font-bold text-navy">[Learner name]</p>
              <p className="mb-1 mt-2 text-xs text-muted">has successfully achieved the</p>
              <p className="mb-5 font-display text-base font-bold text-blue-dark">Certificate in occupational health &amp; safety</p>
              <div className="flex items-end justify-between text-left">
                <div><p className="m-0 text-[9px] tracking-widest text-muted">CERTIFICATE NO.</p><p className="m-0 text-xs font-bold text-navy">OSH-2027-000123</p></div>
                <div className="border-t border-line pt-1 text-[10px] text-muted">Head of qualifications</div>
                <Icon name="qr" size={40} className="text-navy" />
              </div>
            </div>
            <p className="mb-0 mt-5 text-right text-xs text-[#9fb3c8]">Sample certificate · final design to follow</p>
          </div>
        </div>
      </div>
      <div className="rule4" />
    </section>
  );
}

/* ---------- Services: white, blue accent, five-services list card ---------- */
export function ServicesHero() {
  const list: [string, string, string, string][] = [
    ["Testing", "Measure exposure and emissions with calibrated equipment.", "#3fa7d6", "#testing"],
    ["Inspection", "Independent checks of equipment, systems and sites.", "#1f6fb2", "#inspection"],
    ["Auditing", "ISO, legal, fire and supplier audits with clear findings.", "#0b2545", "#auditing"],
    ["Consulting", "Build HSE systems that work and pass audit.", "#ff6a13", "#consulting"],
    ["Assurance", "Independent verification of HSE, ESG and supplier data.", "#5b6770", "#assurance"],
  ];
  return (
    <section className="bg-white">
      <div className="wrap flex flex-wrap items-center gap-10 py-12 md:py-14">
        <div className="min-w-0 flex-[1_1_460px]">
          <Crumb here="Services" />
          <span className="pill mb-5 border border-[#c9dcef] bg-[#eef4fb] text-blue-dark"><Icon name="shield" size={14} /> Testing · Inspection · Certification support</span>
          <h1 className="mb-5 max-w-xl font-display text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[54px]">
            Independent checks <span className="text-blue">you can stand behind.</span>
          </h1>
          <p className="mb-7 max-w-lg text-[17px] leading-relaxed text-muted">Five services under one roof — testing, inspection, auditing, consulting and assurance. Competent people, calibrated equipment and reports that hold up to scrutiny.</p>
          <div className="mb-10 flex flex-wrap gap-3">
            <Link href="#quote" className="btn btn-brand">Request a quote <Icon name="arrow" size={16} /></Link>
            <Link href="/contact" className="btn btn-outline"><Icon name="phone" size={16} /> Talk to an expert</Link>
          </div>
          <Stats dark={false} border="#ff6a13" items={[["5", "core services"], ["ISO", "aligned methods"], ["48 h", "inspection reports*"], ["PK +", "sites nationwide"]]} />
        </div>
        <div className="min-w-0 flex-[1_1_380px]">
          <div className="overflow-hidden rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
            <p className="m-0 border-b border-line bg-[#f6f9fc] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-dark">Our five services</p>
            {list.map(([t, d, c, h], i) => (
              <a key={t} href={h} className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-0 hover:bg-[#f6f9fc] hover:no-underline">
                <span className="w-6 text-xs font-bold text-muted">0{i + 1}</span>
                <span className="h-8 w-1.5 flex-none rounded" style={{ background: c }} />
                <span className="min-w-0 flex-1"><b className="block font-display text-[17px] text-navy">{t}</b><span className="text-[13px] text-muted">{d}</span></span>
                <Icon name="arrow" size={16} className="flex-none text-brand" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="rule5" />
    </section>
  );
}

/* ---------- Industry solutions: pale green, four coloured tiles ---------- */
export function IndustryHero() {
  const tiles: [string, string, string, string, IconName, string, string][] = [
    ["01", "Industries we serve", "Solutions shaped around the risks of your sector.", "#industries", "factory", "bg-green text-white", "text-white"],
    ["02", "Manpower supply", "Certified HSE people, ready to deploy.", "#manpower", "people", "bg-navy text-white", "text-white"],
    ["03", "Outsourcing", "Hand your HSE function to a team that runs it.", "#outsourcing", "swap", "bg-sky-brand text-white", "text-white"],
    ["04", "HSE equipment supply", "Certified PPE, fire and safety equipment.", "#equipment", "box", "bg-brand text-navy", "text-navy"],
  ];
  const serving: [string, IconName][] = [["Oil & gas", "drop"], ["Construction", "helmet"], ["Manufacturing", "factory"], ["Textile", "clipboard"], ["Energy & power", "bolt"], ["Chemical & pharma", "flask"], ["Food & beverage", "leaf"]];
  return (
    <>
      <section className="bg-[#eef7f1]">
        <div className="wrap flex flex-wrap items-center gap-10 py-12 md:py-14">
          <div className="min-w-0 flex-[1_1_440px]">
            <Crumb here="Industry solutions" />
            <span className="pill mb-5 bg-green text-white"><Icon name="briefcase" size={14} /> Industry solutions</span>
            <h1 className="mb-5 max-w-xl font-display text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[54px]">
              People, systems and equipment — <span className="text-green">built for your industry.</span>
            </h1>
            <p className="mb-7 max-w-lg text-[17px] leading-relaxed text-muted">Beyond training and inspection, we supply certified HSE staff, run HSE functions for you and provide the safety equipment your sites need.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="#discuss" className="btn btn-brand">Discuss your requirement <Icon name="arrow" size={16} /></Link>
              <Link href="#industries" className="btn btn-outline">Find your industry</Link>
            </div>
          </div>
          <div className="grid min-w-0 flex-[1_1_420px] grid-cols-2 gap-4">
            {tiles.map(([n, t, d, h, ic, bg, tx]) => (
              <a key={n} href={h} className={`relative flex min-h-[210px] flex-col overflow-hidden rounded-2xl p-5 hover:no-underline ${bg}`}>
                <span className="absolute -bottom-10 -right-10 size-40 rounded-full border-[14px] border-white/10" />
                <span className="mb-auto flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-white/20"><Icon name={ic} size={20} /></span>
                  <span className="text-xs font-bold opacity-80">{n}</span>
                </span>
                <b className="mt-6 block font-display text-xl leading-tight">{t}</b>
                <span className={`mt-1 text-[13px] opacity-90 ${tx}`}>{d}</span>
                <span className="mt-3 text-xs font-bold">Explore →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-navy">
        <div className="wrap flex flex-wrap items-center gap-x-7 gap-y-2 py-5 text-sm text-white">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7fd3a0]">Serving</span>
          {serving.map(([s, ic]) => <span key={s} className="flex items-center gap-2"><Icon name={ic} size={16} className="text-[#7fd3a0]" />{s}</span>)}
        </div>
      </div>
    </>
  );
}

/* ---------- Training: navy, amber accent, stat tiles and finder bar ---------- */
export function TrainingHero({ areas }: { areas: string[] }) {
  const field = "min-h-[46px] rounded-lg border border-line-2 bg-white px-3 text-[14px] font-normal text-ink";
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="arcs absolute inset-0" />
      <div className="wrap relative pb-14 pt-12 md:pt-14">
        <div className="flex flex-wrap items-start gap-10">
          <div className="min-w-0 flex-[1_1_460px]">
            <Crumb here="Training" dark />
            <span className="pill mb-5 bg-amber text-navy">Training</span>
            <h1 className="mb-5 max-w-xl font-display text-[38px] font-extrabold leading-[1.05] tracking-tight md:text-[54px]">
              Training that works <span className="text-amber">on real sites.</span>
            </h1>
            <p className="m-0 max-w-md text-[17px] leading-relaxed text-[#c5d2de]">Seven training areas. Four ways to learn. Clear dates, clear assessment and a certificate anyone can verify.</p>
          </div>
          <div className="mt-8 grid min-w-0 flex-[1_1_320px] grid-cols-2 gap-3 lg:max-w-md">
            {[["7", "training areas"], ["4", "ways to learn"], ["1 day+", "course lengths"], ["QR", "verified certificates"]].map(([n, l]) => (
              <div key={l} className="rounded-xl bg-navy-2 p-5"><p className="m-0 font-display text-2xl font-extrabold text-amber">{n}</p><p className="m-0 text-[13px] text-[#c5d2de]">{l}</p></div>
            ))}
          </div>
        </div>
        <form action="/search" className="mt-10 grid items-end gap-4 rounded-2xl border-b-4 border-amber bg-white p-5 text-ink shadow-2xl md:grid-cols-[2fr_1.4fr_1.2fr_auto]">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-navy">Find a course
            <span className="flex min-h-[46px] items-center gap-2 rounded-lg border border-line-2 px-3 focus-within:border-navy"><Icon name="search" size={16} className="text-muted" /><input name="q" type="search" placeholder="Course name or topic" className="min-w-0 flex-1 border-0 text-[14px] font-normal outline-none" /></span>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-navy">Training area
            <select className={field}><option>All areas</option>{areas.map((a) => <option key={a}>{a}</option>)}</select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-navy">Training method
            <select className={field}><option>Any method</option><option>Online</option><option>Virtual</option><option>In-house</option><option>Classroom</option></select>
          </label>
          <button className="btn btn-amber" type="submit">Show courses</button>
        </form>
      </div>
    </section>
  );
}

/* ---------- About: white, rust accent, photo with navy offset frame ---------- */
export function AboutHero() {
  return (
    <section className="bg-white">
      <div className="wrap flex flex-wrap items-center gap-10 py-12 md:py-14">
        <div className="min-w-0 flex-[1_1_440px]">
          <Crumb here="About OSHEAN" />
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.1em] text-rust">About OSHEAN</p>
          <h1 className="mb-5 max-w-xl font-display text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[54px]">
            Every worker home safe. <span className="text-rust">Every day.</span>
          </h1>
          <p className="mb-7 max-w-md text-[17px] leading-relaxed text-muted">OSHEAN brings training, testing, inspection and HSE solutions together under one roof — for people, business and the environment.</p>
          <dl className="m-0 grid max-w-lg grid-cols-3 overflow-hidden rounded-xl border border-line-2">
            {[["Registered with", "SECP, Pakistan"], ["Head office", "[CITY]"], ["Serving", "Pakistan & abroad"]].map(([k, v]) => (
              <div key={k} className="border-r border-line-2 p-4 last:border-0"><dt className="text-[11px] text-muted">{k}</dt><dd className="m-0 text-[14px] font-bold text-navy">{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative min-w-0 flex-[1_1_400px] pb-6 pr-6">
          <div className="absolute inset-y-6 left-6 right-0 rounded-3xl bg-navy" />
          <Placeholder note="Real photo: OSHEAN team together" className="relative h-[340px] !rounded-tl-[120px] !rounded-tr-2xl !rounded-b-2xl border-4 border-white shadow-xl" />
          <span className="absolute bottom-0 right-0 rounded-xl bg-brand px-5 py-3 font-display text-sm font-bold text-navy">People · Business · Environment</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Resources: centred, search card and quick links ---------- */
export function ResourcesHero() {
  const quick: [string, string, string, string, IconName][] = [
    ["Latest news & updates", "Weekly updates", "#1f6fb2", "#news", "file"],
    ["Webinars & events", "4 upcoming", "#3fa7d6", "#events", "calendar"],
    ["Job placement", "7 open roles", "#2e9e5b", "#jobs", "briefcase"],
    ["Downloads", "9 files", "#ff6a13", "#downloads", "download"],
    ["FAQs", "18 answers", "#1b8a8a", "#faqs", "help"],
  ];
  return (
    <section className="bg-gradient-to-b from-[#f2f6fa] to-[#f9fbfd]">
      <div className="wrap pb-12 pt-12 md:pt-14">
        <Crumb here="Resources" />
        <div className="mx-auto max-w-3xl text-center">
          <span className="pill mb-5 bg-navy text-white"><Icon name="file" size={14} /> Resource centre</span>
          <h1 className="mb-5 font-display text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[54px]">
            Everything you need to <span className="text-blue">stay safe, informed and hired.</span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-[17px] leading-relaxed text-muted">News and HSE alerts, live webinars, job openings, free downloads and answers to common questions — all in one place.</p>
          <form action="/search" role="search" className="mx-auto flex min-h-14 max-w-2xl items-center gap-3 rounded-2xl border border-line bg-white p-1.5 pl-4 shadow-soft focus-within:border-navy">
            <Icon name="search" size={18} className="text-muted" />
            <input name="q" type="search" aria-label="Search resources" placeholder="Search news, events, jobs and downloads" className="min-w-0 flex-1 border-0 text-[15px] outline-none" />
            <select aria-label="Resource type" className="hidden rounded-lg border border-line bg-[#f6f9fc] px-3 py-2.5 text-sm sm:block"><option>All resources</option><option>News</option><option>Events</option><option>Jobs</option><option>Downloads</option></select>
            <button className="btn btn-brand !min-h-[44px]" type="submit">Search</button>
          </form>
          <p className="mb-0 mt-4 flex flex-wrap items-center justify-center gap-2 text-[13px] text-muted">
            Popular: {["Fire safety", "ISO 45001", "Risk assessment", "HSE jobs in UAE", "Training calendar"].map((p) => <Link key={p} href={`/search?q=${encodeURIComponent(p)}`} className="rounded-full border border-line-2 bg-white px-3 py-1 !text-navy hover:no-underline">{p}</Link>)}
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {quick.map(([t, d, c, h, ic]) => (
            <a key={t} href={h} className="rounded-xl border border-[#dbe6f0] bg-white p-5 shadow-soft hover:no-underline" style={{ borderLeft: `4px solid ${c}` }}>
              <span className="mb-3 flex items-center justify-between"><span className="flex size-9 items-center justify-center rounded-lg text-white" style={{ background: c }}><Icon name={ic} size={18} /></span><Icon name="arrow" size={15} className="text-muted" /></span>
              <b className="block font-display text-[15px] leading-tight text-navy">{t}</b>
              <span className="text-[13px] font-semibold" style={{ color: c }}>{d}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact: light left, navy office-hours panel right ---------- */
export function ContactHero() {
  const ways: [IconName, string, string, string][] = [
    ["phone", "Call us", "Mon–Sat, 9 am–6 pm", "bg-[#fff1e7] text-rust"],
    ["chat", "WhatsApp", "Chat with an advisor", "bg-green-soft text-green-dark"],
    ["mail", "Email", "[info@email]", "bg-blue-soft text-blue-dark"],
    ["pin", "Visit us", "3 offices in Pakistan", "bg-[#eef1f6] text-navy"],
  ];
  return (
    <section className="grid lg:grid-cols-[1.35fr_1fr]">
      <div className="bg-[#fafcfe] px-6 py-12 md:py-14 lg:pl-[max(24px,calc((100vw-1240px)/2+24px))] lg:pr-12">
        <Crumb here="Contact" />
        <Eyebrow accent="rust">Contact us</Eyebrow>
        <h1 className="mb-5 max-w-lg font-display text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy md:text-[54px]">
          Let’s make your workplace <span className="text-brand">safer.</span>
        </h1>
        <p className="mb-8 max-w-md text-[17px] leading-relaxed text-muted">Tell us what you need and we’ll put you straight through to the right specialist — no call centres, no waiting in a queue.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ways.map(([ic, t, d, c]) => (
            <div key={t} className="rounded-xl border border-[#dbe6f0] bg-white p-4 shadow-soft">
              <span className={`mb-3 flex size-9 items-center justify-center rounded-lg ${c}`}><Icon name={ic} size={18} /></span>
              <b className="block font-display text-[15px] text-navy">{t}</b>
              <span className="text-[12px] leading-tight text-muted">{d}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden bg-navy px-6 py-12 text-white md:py-14 lg:pl-12 lg:pr-[max(24px,calc((100vw-1240px)/2+24px))]">
        <div className="absolute -bottom-24 -right-20 size-[340px] rounded-full border-[28px] border-white/5" />
        <div className="relative">
          <span className="pill mb-4 bg-[#0e2a4d] !text-[11px] normal-case tracking-normal text-[#7fd3a0]"><span className="size-2 rounded-full bg-[#4ade80]" /> Open now</span>
          <h2 className="mb-1 font-display text-2xl font-bold">Office hours</h2>
          <p className="m-0 text-sm text-[#9fb3c8]">Monday – Saturday</p>
          <p className="mb-5 font-display text-2xl font-bold">9:00 am – 6:00 pm <span className="text-sm font-normal text-[#9fb3c8]">PKT</span></p>
          {[["clock", "Reply within 1 working day", "For most enquiries*"], ["file", "Quotes within 2 working days", "After we receive your scope"], ["people", "One named contact", "For every client account"]].map(([ic, t, d]) => (
            <div key={t} className="flex items-center gap-3 border-t border-[#1d416f] py-3">
              <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-navy-2"><Icon name={ic as IconName} size={16} /></span>
              <p className="m-0 text-sm"><b>{t}</b><br /><span className="text-[#9fb3c8]">{d}</span></p>
            </div>
          ))}
          <p className="mb-0 mt-4 flex items-start gap-3 rounded-xl bg-red p-4 text-sm"><Icon name="alert" size={18} className="mt-0.5 flex-none" /><span>In an emergency, call <b>Rescue 1122</b>. This page is not monitored for emergencies.</span></p>
        </div>
      </div>
    </section>
  );
}
