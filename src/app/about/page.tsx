import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { AboutHero } from "@/components/Heroes";
import { CtaStrip, Eyebrow, Grid, OnThisPage, SampleNote, Section } from "@/components/Blocks";

export const metadata: Metadata = { title: "About OSHEAN", description: "Who OSHEAN is, what drives us, our expertise, accreditations, partnerships and annual reports." };

const expertise = [
  ["Training & education", "Awareness courses to Masters, in seven training areas and four delivery methods.", ["Short courses", "Competency programmes", "Diplomas", "Masters"]],
  ["Testing, inspection & auditing", "Independent checks of workplaces, equipment, systems and suppliers.", ["Testing", "Inspection", "Auditing", "Assurance"]],
  ["Fire safety & emergency", "Fire risk, systems, drills and emergency plans that work on the day.", ["Inspection", "Installation", "Drills", "Emergency plans"]],
  ["Environment & sustainability", "Compliance, waste and carbon — and the systems behind them.", ["ISO 14001", "Waste", "Carbon footprint", "Compliance"]],
  ["Industry solutions & consulting", "People, equipment and advice for safe, compliant operations.", ["Manpower", "Outsourcing", "HSE equipment", "ISO consulting"]],
] as const;

const accreditations = [
  ["Securities and Exchange Commission of Pakistan", "SECP", "Company registration", "Reg. no. [NUMBER]", "Registered"],
  ["[Accreditation body]", "", "Accreditation", "Scope: [SCOPE]", "Status to be confirmed"],
  ["[Awarding body]", "", "Training approval", "Centre no. [NUMBER]", "Status to be confirmed"],
  ["[Government department]", "", "Government approval", "Ref. [NUMBER]", "Status to be confirmed"],
  ["[Professional body]", "", "Professional affiliation", "Member no. [NUMBER]", "Status to be confirmed"],
];

const partners = [
  ["Academic partners", "Universities and colleges for diplomas and Masters."],
  ["Industry partners", "Companies we train, inspect and support."],
  ["Technical partners", "Laboratories and specialists for testing."],
  ["Training delivery partners", "Institutes and schools that run OSHEAN courses."],
];

const why = [
  ["Internationally aligned", "Our programmes follow ISO standards and ILO guidance, so learning carries across borders."],
  ["Practical, not just theory", "Courses are built around real sites, real equipment and real hazards."],
  ["One partner for everything", "Training, testing, inspection, audits and manpower from one accountable team."],
  ["Certificates you can verify", "Every certificate has a unique number and QR code, checkable online in seconds."],
  ["Built around your risks", "We start with your industry, sites and people — then shape the programme."],
  ["Honest about what we offer", "We only show accreditations and partners we can prove."],
];

const reports = [
  ["Annual report [YEAR]", "Latest · PDF", "Download"],
  ["Impact summary [YEAR]", "Summary · PDF", "Download"],
  ["Sustainability report [YEAR]", "Coming soon", "Notify me"],
];

export default function Page() {
  return (
    <>
      <AboutHero />
      <OnThisPage pills items={[["Introduction", "introduction"], ["Mission & vision", "mission"], ["Our expertise", "expertise"], ["Accreditations", "accreditations"], ["Partnerships", "partnerships"], ["Why choose us", "why"], ["Annual reports", "reports"]]} />

      <section id="introduction" className="bg-white">
        <div className="wrap grid gap-8 py-12 md:py-16 lg:grid-cols-[220px_1fr]">
          <div>
            <p className="mb-1 text-[12px] font-bold uppercase tracking-[0.1em] text-rust">Company introduction</p>
            <p className="m-0 font-display text-7xl font-extrabold leading-none text-brand">01</p>
            <p className="mt-2 text-sm text-muted">Who we are and why OSHEAN exists.</p>
          </div>
          <div>
            <h2 className="mb-5 max-w-3xl font-display text-2xl font-bold leading-snug text-navy md:text-[30px]">OSHEAN is an occupational safety, health and environment organisation built to raise the standard of workplace safety in Pakistan and beyond.</h2>
            <p className="mb-4 max-w-3xl text-[16px] leading-relaxed text-muted">We train people, test and inspect workplaces, audit systems and supply the people and equipment that keep sites running safely. One partner, from the first awareness session to a Masters degree.</p>
            <p className="mb-8 max-w-3xl text-[15px] text-muted">[Founding story: when and why OSHEAN was started, by whom, and the gap it set out to fill.]</p>
            <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
              {[["People", "Skills, competence and safe behaviour for every worker.", "people", "bg-amber text-navy"], ["Business", "Compliance, quality and fewer losses for every organisation.", "building", "bg-blue text-white"], ["Environment", "Cleaner operations and responsible use of resources.", "leaf", "bg-green text-white"]].map(([t, d, ic, c]) => (
                <div key={t} className="flex gap-3"><span className={`flex size-10 flex-none items-center justify-center rounded-lg ${c}`}><Icon name={ic as "people"} size={20} /></span><div><b className="block font-display text-navy">{t}</b><span className="text-[13px] leading-snug text-muted">{d}</span></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section id="mission" tone="mist" accent="rust" eyebrow="Our mission & vision" title="What drives us" lead="The direction we hold ourselves to, in every course and every site visit.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[14px] border-b-4 border-brand bg-navy p-8 text-white">
            <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-brand text-white"><Icon name="eye" size={20} /></span>
            <p className="eyebrow text-brand">Our vision</p>
            <p className="m-0 font-display text-2xl font-bold leading-snug">To contribute towards safer workplaces, professional excellence and sustainable industries.</p>
          </div>
          <div className="rounded-[14px] border border-line border-t-4 border-t-brand bg-white p-8 text-navy">
            <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-[#fff3ea] text-brand"><Icon name="target" size={20} /></span>
            <p className="eyebrow">Our mission</p>
            <p className="m-0 font-display text-2xl font-bold leading-snug">To provide quality-driven education, technical services and business solutions.</p>
          </div>
        </div>
        <p className="eyebrow mb-3 mt-8 text-rust">Our core values</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {[["Integrity","shield"],["Professional excellence","target"],["Safety first","helmet"],["Innovation","bulb"],["Accountability","clipboard"],["Sustainability","leaf"],["Customer commitment","people"]].map(([v,ic]) => (
            <div key={v} className="card flex flex-col items-center gap-2 p-4 text-center"><span className="flex size-9 items-center justify-center rounded-full bg-[#fff3ea] text-brand"><Icon name={ic as "check"} size={17} /></span><b className="font-display text-[12px] leading-tight text-navy">{v}</b></div>
          ))}
        </div>
      </Section>

      <Section id="expertise" accent="rust" eyebrow="Our expertise" title="Five areas, one integrated team" lead="Specialists who train, test, inspect and advise — so your safety programme fits together.">
        <ol className="m-0 flex list-none flex-col p-0">
          {expertise.map(([t, d, tags], i) => (
            <li key={t} className="flex flex-wrap items-center gap-5 border-t border-line py-5 last:border-b">
              <span className={`w-14 font-display text-3xl font-extrabold ${["text-amber","text-blue","text-red","text-green","text-muted"][i]}`}>0{i + 1}</span>
              <div className="min-w-0 flex-[2_1_300px]">
                <h3 className="m-0 font-display text-lg font-bold text-navy">{t}</h3>
                <p className="m-0 text-[15px] text-muted">{d}</p>
              </div>
              <div className="flex flex-[1_1_240px] flex-wrap gap-2">
                {tags.map((x) => <span key={x} className={`rounded-full border bg-white px-3 py-1 text-xs font-semibold ${["border-amber/50 text-amber-dark","border-blue/40 text-blue-dark","border-red/40 text-red-dark","border-green/40 text-green-dark","border-line-2 text-muted"][i]}`}>{x}</span>)}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="accreditations" tone="mist" accent="rust" eyebrow="Accreditations & affiliations" title="Recognition you can check" lead="Every entry links to the issuing body, so clients can verify it themselves.">
        <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <thead className="bg-navy text-xs uppercase tracking-wider text-white">
              <tr>{["Logo", "Body", "Type", "Reference", "Status"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {accreditations.map(([body, abbr, type, ref, status]) => (
                <tr key={body} className="border-t border-line">
                  <td className="px-4 py-3"><span className="inline-flex h-10 w-16 items-center justify-center rounded bg-mist text-xs text-muted">Logo</span></td>
                  <td className="px-4 py-3 font-semibold text-navy">{body}{abbr && <span className="block text-xs font-normal text-muted">{abbr}</span>}</td>
                  <td className="px-4 py-3">{type}</td>
                  <td className="px-4 py-3">{ref}</td>
                  <td className="px-4 py-3"><span className={`rounded-md px-2 py-1 text-xs font-semibold ${status === "Registered" ? "bg-[#dff3e7] text-green-dark" : "bg-[#fef3d2] text-amber-dark"}`}>{status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SampleNote>Entries in brackets are filled in only after written confirmation from each body.</SampleNote>
      </Section>

      <Section id="partnerships" accent="rust" eyebrow="Partnerships" title="Stronger together" lead="We work with partners who share our standards — in education, industry and technical services.">
        <Grid min={250}>
          {partners.map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3 className="mb-1 font-display text-lg font-bold text-navy">{t}</h3>
              <p className="mb-4 text-[15px] text-muted">{d}</p>
              <div className="flex gap-2">{[1, 2, 3].map((n) => <span key={n} className="inline-flex h-10 flex-1 items-center justify-center rounded bg-mist text-xs text-muted">Logo</span>)}</div>
            </div>
          ))}
        </Grid>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-brand p-7 text-navy">
          <div>
            <h3 className="m-0 font-display text-xl font-bold">Become an OSHEAN partner</h3>
            <p className="m-0 text-navy/80">Institutes, schools and companies: deliver our courses or work with us on projects.</p>
          </div>
          <Link href="/contact#message" className="btn btn-navy">Partner with us</Link>
        </div>
      </Section>

      <section id="why" className="bg-navy dots text-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <Eyebrow accent="rust">Why choose us</Eyebrow>
            <h2 className="h2 !text-white">Six reasons clients trust OSHEAN</h2>
            <p className="mb-6 mt-4 text-[15px] text-[#c5d2de]">We would rather show you than tell you. Ask us for a site visit or a sample session.</p>
            <Link href="/contact#message" className="btn btn-brand">Request a site visit</Link>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {why.map(([t, d], i) => (
              <div key={t} className={`border-t pt-4 ${i === 0 ? "border-brand" : "border-white/20"}`}>
                <p className="mb-1.5 font-display text-xs font-bold text-brand">0{i + 1}</p>
                <h3 className="mb-1.5 font-display text-lg font-bold text-white">{t}</h3>
                <p className="m-0 text-[14px] text-[#c5d2de]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="reports" accent="rust" eyebrow="Annual reports" title="Our progress, in the open" lead="What we delivered each year — people trained, sites supported and lessons learned.">
        <div className="grid gap-6 md:grid-cols-3">
          {reports.map(([t, m, a], i) => {
            const cover = ["bg-navy text-white border-l-4 border-brand", "bg-brand text-navy border-l-4 border-navy", "bg-[#e3eef9] text-navy border-l-4 border-blue"][i];
            const yc = ["text-brand", "text-navy", "text-blue"][i];
            return (
              <div key={t}>
                <div className={`flex aspect-[4/5] flex-col justify-between rounded-[14px] p-6 ${cover}`}>
                  <p className="eyebrow m-0 opacity-80">OSHEAN</p>
                  <h3 className="m-0 font-display text-2xl font-bold">{t.replace(" [YEAR]", "")}<span className={`block text-4xl ${yc}`}>[YEAR]</span></h3>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3"><span className="text-sm text-muted">{m}</span><span className="btn btn-outline !min-h-[38px] cursor-default">{a}</span></div>
              </div>
            );
          })}
        </div>
        <SampleNote>Report files will be linked here once published by OSHEAN.</SampleNote>
      </Section>

      <CtaStrip tone="white" title="Let’s talk about your workplace." ctas={[{ label: "Get in touch", href: "/contact" }, { label: "Explore training", href: "/training", variant: "outline" }]} />
    </>
  );
}
