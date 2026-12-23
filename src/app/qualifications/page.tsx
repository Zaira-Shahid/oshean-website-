import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Checks, Eyebrow, Grid, OnThisPage, Section, VerifyBox } from "@/components/Blocks";
import { QualificationsHero } from "@/components/Heroes";
import { FrameworkTable, PathwayExplorer } from "@/components/QualExplorers";

export const metadata: Metadata = { title: "Qualifications", description: "Four qualification levels in health & safety, environment and fire safety: Awards, Certifications, Diplomas and Masters." };

const subj = {
  hs: { pill: "bg-blue-soft text-blue-dark", bar: "#1f6fb2", head: "bg-blue-soft", text: "text-blue-dark", tick: "blue" as const },
  env: { pill: "bg-green-soft text-green-dark", bar: "#2e9e5b", head: "bg-green-soft", text: "text-green-dark", tick: "green" as const },
  fire: { pill: "bg-red-soft text-red-dark", bar: "#d7263d", head: "bg-red-soft", text: "text-red-dark", tick: "red" as const },
};

const awards = [
  [subj.hs, "Health & safety", "Award in health & safety at work", ["Hazards and risk at work", "Safe work practices", "Reporting incidents and near misses"]],
  [subj.env, "Environment", "Award in environmental awareness", ["Environmental impacts at work", "Waste, water and pollution", "Your role in protecting the site"]],
  [subj.fire, "Fire safety", "Award in fire safety", ["How fires start and spread", "Fire prevention at work", "Evacuation and extinguishers"]],
] as const;

const certs = [
  [subj.hs, "Occupational health & safety", "Certificate in occupational health & safety", ["Managing health & safety", "Risk assessment", "Workplace hazards & controls", "Incident investigation"], "4 weeks"],
  [subj.env, "Environmental management", "Certificate in environmental management", ["Environmental law & ISO 14001", "Aspects & impacts", "Waste, water & air", "Environmental monitoring"], "3 weeks"],
  [subj.fire, "Fire safety & emergency", "Certificate in fire safety & risk assessment", ["Fire science & behaviour", "Fire risk assessment", "Fire protection systems", "Emergency planning"], "3 weeks"],
] as const;

const diplomas = [
  [subj.hs, "Health & safety", "Diploma in occupational health & safety management", "HSE management systems · Leadership & culture · Legal compliance · Auditing · Contractor safety · Work-based project", "9 months"],
  [subj.env, "Environment", "Diploma in environmental management", "Environmental management systems · Impact assessment · Carbon & energy · Waste strategy · Reporting · Work-based project", "8 months"],
  [subj.fire, "Fire safety", "Diploma in fire safety & emergency management", "Fire engineering basics · Fire strategy · Emergency management · Major hazards · Investigation · Work-based project", "8 months"],
] as const;

const faqs: [string, string][] = [
  ["What is the difference between an Award, a Certification and a Diploma?", "Awards are short, entry-level courses. Certifications are assessed professional qualifications over a few weeks. Diplomas are in-depth programmes for managers and specialists, built around a project in your own workplace."],
  ["Which level should I start at?", "New starters begin with an Award. Supervisors and safety officers usually start at Certification. Book free advice and we will place you."],
  ["Can I study from outside Pakistan?", "Yes. Many programmes are delivered online, and international learners can pay in USD."],
  ["Can my employer pay for my qualification?", "Yes. We invoice your company directly."],
  ["How do employers check my certificate?", "Every certificate has a unique number and QR code, checkable online."],
  ["Is the Masters degree recognised?", "The Masters is awarded by the partner university. Recognition status will be confirmed before launch."],
];

export default function Page() {
  return (
    <>
      <QualificationsHero />
      <OnThisPage items={[["Pathway", "pathway"], ["All qualifications", "framework"], ["Awards", "awards"], ["Certifications", "certifications"], ["Diplomas", "diplomas"], ["Masters", "masters"], ["How to enrol", "enrol"], ["Assessment", "assessment"], ["Recognition", "recognition"], ["FAQs", "faqs"]]} />

      <Section id="pathway" eyebrow="Your qualification pathway" title="Four levels. One clear route to the top." lead="Start where you are today. Each level builds on the one before, so learners can progress from their first Award to a Masters.">
        <PathwayExplorer />
        <p className="mb-0 mt-3 text-[12px] text-muted">Durations and entry requirements are samples for layout. Final details to be confirmed per qualification.</p>
      </Section>

      <Section id="framework" tone="mist" eyebrow="Qualification framework" title="Every qualification, at a glance" lead="Pick a subject to focus the table. Each row is a level; each column is a subject area.">
        <FrameworkTable />
      </Section>

      <Section id="awards" eyebrow="Level 01 · Awards" title="Awards — the right first step" lead="Short, practical and open to everyone. Ideal for new staff, site workers and whole-team compliance." action={<div className="flex flex-wrap gap-2">{["1 day", "Classroom · Online · In-house", "Short knowledge test"].map((t) => <span key={t} className="rounded-full bg-[#f3f6fa] px-3 py-1.5 text-xs font-semibold text-navy">{t}</span>)}</div>}>
        <Grid min={290}>
          {awards.map(([s, cat, t, pts]) => (
            <div key={t} className="flex flex-col gap-3 rounded-2xl border border-[#dbe6f0] bg-white p-6 shadow-soft" style={{ borderLeft: `4px solid ${s.bar}` }}>
              <div className="flex items-center justify-between"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${s.pill}`}>{cat}</span><span className="flex items-center gap-1 text-xs text-muted"><Icon name="clock" size={13} />1 day</span></div>
              <h3 className="m-0 font-display text-xl font-bold text-navy">{t}</h3>
              <Checks tone={s.tick} items={[...pts]} />
              <p className="m-0 mt-auto flex items-center justify-between border-t border-line pt-3 text-xs text-muted">No experience needed <Link href="/contact#message" className="text-[13px] font-semibold">Book this award →</Link></p>
            </div>
          ))}
        </Grid>
      </Section>

      <Section id="certifications" tone="mist" eyebrow="Level 02 · Certifications" title="Certifications for working professionals" lead="For safety officers and supervisors who need a respected, assessed qualification to move up." action={<Link href="/contact#message" className="link-arrow text-sm">Compare all certifications →</Link>}>
        <Grid min={290}>
          {certs.map(([s, area, t, units, dur]) => (
            <div key={t} className="flex flex-col overflow-hidden rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
              <div className={`border-b-[3px] p-5 ${s.head}`} style={{ borderColor: s.bar }}>
                <p className={`mb-1 text-[11px] font-bold uppercase tracking-[0.1em] ${s.text}`}>{area}</p>
                <h3 className="m-0 font-display text-xl font-bold leading-snug text-navy">{t}</h3>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5">
                <p className="m-0 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">What you’ll cover</p>
                <ul className="m-0 list-none p-0">{units.map((u, i) => <li key={u} className="flex gap-4 border-b border-line py-2 text-[14px] last:border-0"><b className="w-6 text-xs text-navy">U{i + 1}</b>{u}</li>)}</ul>
                <div className="grid grid-cols-2 gap-2">
                  <p className="m-0 rounded-lg bg-[#f3f6fa] p-3 text-[11px] text-muted">Duration<b className="block text-[14px] text-navy">{dur}</b></p>
                  <p className="m-0 rounded-lg bg-[#f3f6fa] p-3 text-[11px] text-muted">Assessment<b className="block text-[14px] text-navy">Exam + practical</b></p>
                </div>
                <Link href="/contact#message" className="btn btn-navy mt-auto">View certification</Link>
              </div>
            </div>
          ))}
        </Grid>
      </Section>

      <section id="diplomas" className="bg-white">
        <div className="wrap py-14 md:py-20">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-xl"><Eyebrow accent="blue">Level 03 · Diplomas</Eyebrow><h2 className="h2">Diplomas for HSE leaders</h2><p className="lead mt-3">In-depth programmes for managers and specialists, built around a real project in your own workplace.</p></div>
            <aside className="rounded-2xl bg-navy p-5 text-white lg:w-[340px]">
              <h3 className="mb-3 font-display text-lg font-bold">Study while you work</h3>
              <Checks dark items={["Live online workshops every 2 weeks", "A personal tutor for each learner", "Project based on your own workplace"]} />
            </aside>
          </div>
          <ol className="m-0 list-none border-t border-line p-0">
            {diplomas.map(([s, area, t, mods, dur], i) => (
              <li key={t} className="flex flex-wrap items-center gap-6 border-b border-line py-6">
                <span className="w-14 font-display text-4xl font-extrabold" style={{ color: s.bar }}>0{i + 1}</span>
                <div className="min-w-0 flex-[3_1_300px]">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${s.pill}`}>{area}</span>
                  <h3 className="mb-1 mt-2 font-display text-xl font-bold text-navy">{t}</h3>
                  <p className="m-0 text-[13px] text-muted">{mods}</p>
                </div>
                <div className="flex flex-[1_1_220px] gap-8 text-[12px] text-muted">
                  <span>Duration<b className="block text-[13px] text-navy">{dur}</b></span><span>Modules<b className="block text-[13px] text-navy">6</b></span><span>Study<b className="block text-[13px] text-navy">Blended</b></span>
                </div>
                <div className="flex flex-col items-center gap-2"><Link href="/contact#message" className="btn btn-outline !min-h-[38px] !px-4 !text-[13px]">View diploma</Link><Link href="/contact#message" className="flex items-center gap-1 text-[12px] font-bold !text-rust"><Icon name="file" size={12} />Syllabus PDF</Link></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="masters" className="bg-navy text-white">
        <div className="wrap py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr]">
            <div>
              <p className="mb-3 flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#8ec1ea]"><span className="h-0.5 w-6 bg-brand" />Level 04 · Masters</p>
              <h2 className="mb-4 font-display text-4xl font-extrabold leading-tight text-white">Masters in occupational safety, health &amp; environment</h2>
              <p className="mb-6 max-w-lg text-[15px] text-[#c5d2de]">A postgraduate degree for future HSE directors, delivered with a partner university. Built for working professionals in Pakistan and the region.</p>
              <div className="mb-5 flex flex-wrap gap-3"><Link href="/contact#message" className="btn btn-brand">Register interest</Link><Link href="/contact#message" className="btn btn-ghost"><Icon name="file" size={15} />Programme brochure</Link></div>
              <p className="m-0 flex max-w-md items-start gap-2 rounded-lg bg-navy-2 p-3 text-[13px] text-[#c5d2de]"><Icon name="shield" size={15} className="mt-0.5 flex-none" /><span>Delivered with <b className="text-white">[Partner university]</b>. HEC recognition to be confirmed before launch.</span></p>
            </div>
            <dl className="m-0 h-fit rounded-2xl border border-[#1d416f] bg-navy-2 p-6">
              <h3 className="mb-2 font-display text-base font-bold">Programme at a glance</h3>
              {[["Award", "MSc, awarded by the partner university"], ["Duration", "2 years part-time"], ["Structure", "8 taught modules + dissertation"], ["Study", "Weekends and online"], ["Intakes", "[Spring] and [Autumn]"], ["Entry", "Bachelor’s degree, or Diploma + experience"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-t border-[#1d416f] py-2.5 text-[13px]"><dt className="text-[#9fb3c8]">{k}</dt><dd className="m-0 text-right font-semibold text-white">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[["MSc Occupational health & safety", "border-t-blue"], ["MSc Environmental management", "border-t-green"], ["MSc Fire safety engineering & management", "border-t-red"]].map(([t, c]) => (
              <div key={t} className={`rounded-xl border border-[#1d416f] border-t-4 bg-navy-2 p-5 ${c}`}>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ec1ea]">Specialisation</p>
                <p className="mb-3 font-display text-lg font-bold">{t}</p>
                <Link href="/contact#message" className="text-[13px] font-bold !text-brand">Programme details →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enrol" className="bg-mist">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow accent="blue">How to enrol</Eyebrow>
            <h2 className="h2 mb-8">Four steps from enquiry to certificate</h2>
            <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-4">
              {[["Choose", "Pick your level and subject, or ask us for free advice."], ["Check entry", "Send your CV and certificates. We confirm in 2 working days."], ["Apply & pay", "Pay in full or in instalments. Employers can pay for staff."], ["Qualify", "Learn, get assessed and receive a verifiable certificate."]].map(([t, d], i) => (
                <li key={t} className={`border-t-2 pt-3 ${i === 3 ? "border-brand" : "border-blue"}`}>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted">Step {i + 1}</p>
                  <p className="mb-1 font-display text-lg font-bold text-navy">{t}</p>
                  <p className="m-0 text-[12px] leading-snug text-muted">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-fit rounded-2xl border border-line bg-white p-5 shadow-soft">
            <h3 className="mb-1 font-display text-base font-bold text-navy">Fees &amp; ways to pay</h3>
            <p className="mb-2 text-[12px] text-muted">Fees are listed on each qualification page.</p>
            {([["Pay in full", "Bank transfer or card", "briefcase"], ["Instalments", "Spread the fee over the course", "clock"], ["Employer sponsored", "We invoice your company directly", "people"], ["International learners", "Pay in USD; study online", "globe"]] as [string, string, "clock"][]).map(([t, d, ic]) => (
              <div key={t} className="flex items-center gap-3 border-t border-line py-2.5"><span className="flex size-8 flex-none items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={ic} size={15} /></span><p className="m-0 text-[13px] font-bold text-navy">{t}<span className="block text-[11px] font-normal text-muted">{d}</span></p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="assessment" className="bg-white">
        <div className="wrap py-14 md:py-20">
          <Eyebrow accent="blue">Assessment &amp; certification</Eyebrow>
          <h2 className="h2">Assessed properly. Verified instantly.</h2>
          <p className="lead mb-8 mt-3 max-w-xl">Every qualification is assessed fairly and recorded. Each certificate has a unique number and QR code.</p>
          <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {([["Written exams", "Supervised exams at our centres or online with a live invigilator.", "pencil"], ["Practical assessment", "An assessor observes real tasks on site or in a workshop.", "people"], ["Assignments & projects", "Case studies and work-based projects for Diplomas and Masters.", "file"], ["Quality checked", "Every result is checked internally and moderated externally.", "shield"]] as [string, string, "file"][]).map(([t, d, ic]) => (
                <div key={t} className="rounded-xl border border-[#dbe6f0] bg-white p-5 shadow-soft"><span className="mb-3 flex size-9 items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={ic} size={17} /></span><h3 className="mb-1 font-display text-[15px] font-bold text-navy">{t}</h3><p className="m-0 text-[12px] leading-snug text-muted">{d}</p></div>
              ))}
            </div>
            <VerifyBox />
          </div>
        </div>
      </section>

      <section id="recognition" className="bg-[#f3f8fc]">
        <div className="wrap py-14 md:py-20">
          <Eyebrow accent="blue">Recognition</Eyebrow>
          <h2 className="h2">Who stands behind our qualifications</h2>
          <p className="lead mb-8 mt-3 max-w-xl">We show partner and accreditation logos only after written approval from each body.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[["[Awarding body logo]", "Awarding body", "[Name of the body that awards each qualification]"], ["[University logo]", "University partner", "[Partner university] for the Masters programme"], ["[Accreditation logo]", "Accreditation", "[Accreditation status, shown only once confirmed]"], ["SECP", "Registered organisation", "OSHEAN is registered with SECP in Pakistan"]].map(([logo, t, d], i) => (
              <div key={t} className={`rounded-xl border border-[#dbe6f0] bg-white p-5 ${i === 3 ? "md:col-span-3" : ""}`}>
                <span className="mb-3 flex h-10 items-center justify-center rounded bg-[#f3f6fa] text-[11px] text-muted">{logo}</span>
                <h3 className="mb-1 font-display text-[15px] font-bold text-navy">{t}</h3>
                <p className="m-0 text-[12px] text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <Eyebrow accent="blue">FAQs</Eyebrow>
            <h2 className="h2">Questions about qualifications</h2>
            <p className="mt-4 text-[14px] text-muted">Still unsure? <Link href="/contact#message" className="font-bold !text-rust">Talk to an advisor →</Link></p>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q} className="mb-2.5 rounded-xl border border-line-2 bg-white px-5 py-3.5">
                <summary className="cursor-pointer font-display text-[14px] font-semibold text-navy">{q}</summary>
                <p className="mb-0 mt-2 text-[14px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-5 py-10">
          <div><h2 className="m-0 font-display text-2xl font-bold">Not sure which qualification fits you?</h2><p className="m-0 mt-1 text-[14px] text-white/85">Book a free 15-minute call with a qualifications advisor.</p></div>
          <div className="flex flex-wrap gap-3"><Link href="/contact#message" className="btn bg-white !text-navy">Book free advice</Link><Link href="/contact#message" className="btn btn-navy">Download prospectus</Link></div>
        </div>
      </section>
    </>
  );
}
