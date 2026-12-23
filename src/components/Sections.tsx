import Link from "next/link";
import Icon from "./Icon";
import Photo from "./Photo";
import { featuredCourses, hierarchy, resources, serviceTiles } from "@/data/content";

const display = "font-display";

export function ChoosePath() {
  const paths = [
    { title: "I want to learn", text: "Courses, competency programmes, diplomas and certificates.", cta: "Find a course →", href: "/training", icon: "cap", top: "#f2b705", bg: "#fef3d2", fg: "#8a6400" },
    { title: "My company needs a service", text: "Testing, inspection, audits, fire safety and environment.", cta: "See services →", href: "/services", icon: "shield", top: "#1f6fb2", bg: "#e3eef8", fg: "#164f80" },
    { title: "I want to partner", text: "Institutes, schools, companies and training providers.", cta: "Become a partner →", href: "/contact", icon: "handshake", top: "#ff6a13", bg: "#ffe9dc", fg: "#b4430a" },
  ] as const;
  return (
    <section className="bg-white">
      <div className="wrap py-14 md:py-20">
        <h2 className="h2 mb-8 text-center">Choose your path</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {paths.map((p) => (
            <Link key={p.title} href={p.href} style={{ borderTop: `5px solid ${p.top}` }} className="card block rounded-t-none p-8 transition-shadow hover:no-underline hover:shadow-md">
              <div style={{ background: p.bg, color: p.fg }} className="mb-5 flex size-14 items-center justify-center rounded-[14px]">
                <Icon name={p.icon} size={28} />
              </div>
              <h3 className={`${display} mb-2 text-2xl font-bold text-navy`}>{p.title}</h3>
              <p className="mb-4 text-base leading-relaxed text-muted">{p.text}</p>
              <span className="link-arrow">{p.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-mist">
      <div className="wrap flex flex-wrap items-center gap-14 py-16 md:py-20">
        <Photo alt="OSHEAN trainer with learners" brief="Photo: OSHEAN team or trainer with learners" className="min-w-0 flex-[1_1_420px] rounded-xl [aspect-ratio:5/4]" />
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="eyebrow text-rust">Who we are</p>
          <h2 className="h2 mb-4">Safety, quality and skills — one organisation</h2>
          <p className="lead mb-7">We help organisations improve performance, protect people, manage risk and meet applicable requirements.</p>
          <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
            <div className="card p-5">
              <p className="mb-1.5 font-bold text-navy">Vision</p>
              <p className="m-0 text-[15px] leading-snug text-muted">Safer workplaces, professional excellence, sustainable industries.</p>
            </div>
            <div className="card p-5">
              <p className="mb-1.5 font-bold text-navy">Mission</p>
              <p className="m-0 text-[15px] leading-snug text-muted">Quality-driven education, technical services and business solutions.</p>
            </div>
          </div>
          <Link href="/about" className="link-arrow">More about OSHEAN →</Link>
        </div>
      </div>
    </section>
  );
}

export function DigitalSafety() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end gap-x-14 gap-y-6">
          <div className="min-w-0 flex-[1_1_460px]">
            <p className="eyebrow text-sky">The new era of HSE</p>
            <h2 className="h2 !text-white">AI and digital tools, used the safe way</h2>
          </div>
          <p className="m-0 min-w-0 flex-[1_1_380px] text-[17px] leading-relaxed text-[#c5d2de]">
            Technology works best when it follows the hierarchy of controls. Here is how each level can use it.
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          {hierarchy.map((h) => (
            <div key={h.step} style={{ marginRight: `${h.inset}%` }} className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl bg-navy-2 px-6 py-[18px] max-md:!mr-0">
              <span className={`${display} flex-[0_0_200px] text-lg font-bold`}>{h.step}</span>
              <span className="flex-[1_1_300px] text-[15px] text-[#d8e3ec]">{h.text}</span>
              {h.tag && (
                <span style={{ background: h.tagBg }} className="rounded-full px-2.5 py-1 text-xs font-semibold text-navy">
                  {h.tag}
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mb-0 mt-5 text-[13px] text-[#a9bacb]">
          Adapted from ILO (2025), Revolutionizing health and safety: The role of AI and digitalization at work, after Safetytech Accelerator (2024).
        </p>
      </div>
    </section>
  );
}

export function FeaturedCourses() {
  return (
    <section className="bg-white">
      <div className="wrap py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[#8a6400]">Featured courses</p>
            <h2 className="h2">Upcoming courses</h2>
          </div>
          <Link href="/training" className="link-arrow">Full training calendar →</Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
          {featuredCourses.map((c) => (
            <article key={c.title} className="card overflow-hidden">
              <Photo alt={c.title} brief={c.brief} className="w-full [aspect-ratio:16/10]" />
              <div className="p-5">
                <span className="mb-2.5 inline-block rounded-md bg-[#fef3d2] px-2 py-1 text-xs font-semibold text-amber-dark">{c.level}</span>
                <h3 className={`${display} mb-1.5 text-xl font-bold text-navy`}>{c.title}</h3>
                <p className="mb-3.5 text-sm text-muted">{c.mode} · [NEXT DATE]</p>
                <Link href={`/training/${c.slug}`} className="link-arrow text-[15px]">View course →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const flagships = [
    { title: "Fire safety", text: "Everything from the extinguisher on the wall to the plan on the day.", href: "/services/fire-safety", icon: "fire", color: "#d7263d", dark: "#8f1424", bg: "#fff1f3", border: "#f7c9cf", tags: ["Inspection", "Installation", "Training", "Emergency plans"], cta: "Explore fire safety →" },
    { title: "Environment & sustainability", text: "Meet environmental rules today and plan for a lower-carbon tomorrow.", href: "/services/environment", icon: "leaf", color: "#2e9e5b", dark: "#1b6b3d", bg: "#eef8f2", border: "#c3e6d1", tags: ["Compliance", "Waste management", "Carbon footprint", "ISO 14001"], cta: "Explore environment →" },
  ] as const;
  return (
    <section id="services" className="bg-white">
      <div className="wrap py-16 md:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_420px]">
            <p className="eyebrow text-blue-dark">Services</p>
            <h2 className="h2">Testing, inspection, audit and more</h2>
          </div>
          <p className="m-0 min-w-0 flex-[1_1_320px] text-[17px] leading-relaxed text-muted">One partner for compliance on site — from fire systems to environmental reports.</p>
        </div>

        <div className="mb-4 flex flex-wrap gap-4">
          {flagships.map((f) => (
            <Link key={f.title} href={f.href} style={{ background: f.bg, border: `1px solid ${f.border}`, borderTop: `6px solid ${f.color}` }} className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5 rounded-b-[18px] p-8 hover:no-underline">
              <div className="flex items-center justify-between gap-3">
                <span style={{ background: f.color }} className="flex size-[60px] items-center justify-center rounded-2xl text-white">
                  <Icon name={f.icon} size={30} />
                </span>
                <span style={{ color: f.dark }} className="text-xs font-semibold uppercase tracking-wider">Flagship</span>
              </div>
              <h3 className={`${display} m-0 text-[28px] font-extrabold text-navy`}>{f.title}</h3>
              <p className="m-0 text-base leading-relaxed text-muted">{f.text}</p>
              <div className="flex flex-wrap gap-2">
                {f.tags.map((t) => (
                  <span key={t} style={{ border: `1px solid ${f.border}`, color: f.dark }} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium">{t}</span>
                ))}
              </div>
              <span style={{ color: f.dark }} className="mt-1 text-[15px] font-semibold">{f.cta}</span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
          {serviceTiles.map((s) => (
            <Link key={s.title} href={s.href} style={{ background: s.tint, border: `1px solid ${s.border}`, borderTop: `5px solid ${s.color}` }} className="flex flex-col gap-3 rounded-b-2xl p-[26px] hover:no-underline">
              <span style={{ background: s.color, color: s.iconColor ?? "#fff" }} className="flex size-[50px] items-center justify-center rounded-[14px]">
                <Icon name={s.icon} size={26} />
              </span>
              <h3 className={`${display} m-0 text-[21px] font-bold text-navy`}>{s.title}</h3>
              <p className="m-0 text-[15px] leading-snug text-muted">{s.text}</p>
              <span style={{ color: s.dark }} className="text-sm font-semibold">{s.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const roles = ["Fire watcher", "Hole watcher", "Authorised gas tester", "Forklift operator", "Banksman / slinger"];
  const steps = ["Enrol", "Train & assess", "Placement support"];
  return (
    <section className="bg-white">
      <div className="wrap flex flex-wrap items-center gap-14 py-16 md:py-20">
        <div className="min-w-0 flex-[1_1_460px]">
          <p className="eyebrow text-[#8a6400]">Skills &amp; job placement</p>
          <h2 className="h2 mb-4">Learn a skill. Get site-ready.</h2>
          <p className="lead mb-6">Competency-based programmes for in-demand site roles.</p>
          <ul className="mb-8 flex flex-wrap gap-2 p-0">
            {roles.map((r) => (
              <li key={r} className="list-none rounded-full border border-line-2 px-3.5 py-2 text-[15px] text-navy">{r}</li>
            ))}
          </ul>
          <ol className="mb-7 grid list-none grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 p-0">
            {steps.map((s, i) => (
              <li key={s} className="rounded-xl bg-mist p-4">
                <p className={`${display} m-0 mb-1 text-[22px] font-extrabold text-rust`}>{i + 1}</p>
                <p className="m-0 font-semibold text-navy">{s}</p>
              </li>
            ))}
          </ol>
          <Link href="/training/competency-programmes" className="btn btn-brand">Explore skill programmes</Link>
        </div>
        <Photo alt="OSHEAN trainees on site" brief="Photo: OSHEAN trainees on site" className="min-w-0 max-h-[560px] flex-[1_1_420px] rounded-xl [aspect-ratio:4/5]" />
      </div>
    </section>
  );
}

export function Resources() {
  return (
    <section id="resources" className="bg-mist">
      <div className="wrap py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-blue-dark">Resources</p>
            <h2 className="h2">Latest news & resources</h2>
          </div>
          <Link href="/resources" className="link-arrow">All resources →</Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {resources.map((r) => (
            <article key={r.kind} className="card overflow-hidden">
              <Photo alt={r.brief} brief={r.brief} className="w-full [aspect-ratio:16/9]" />
              <div className="p-[22px]">
                <p className="mb-2 text-[13px] font-semibold text-blue-dark">{r.kind} · [DATE]</p>
                <h3 className={`${display} m-0 text-xl font-bold text-navy`}>{r.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
