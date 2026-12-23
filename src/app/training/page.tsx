import type { Metadata } from "next";
import Link from "next/link";
import FilterTabs from "@/components/FilterTabs";
import Icon, { type IconName } from "@/components/Icon";
import { TrainingHero } from "@/components/Heroes";
import { Checks, CtaStrip, Eyebrow, Faq, Grid, Section } from "@/components/Blocks";

export const metadata: Metadata = { title: "Training", description: "Seven training areas, four ways to learn, clear dates, assessment and QR-verified certificates." };

const areas = ["Occupational health & safety", "Environment & sustainability", "Fire safety & emergency", "First aid & medical response", "Competency skills-based", "Laws & regulations", "Soft skills & HR"];

const catalogue = [
  { cat: areas[0], title: "Health & safety awareness", dur: "1 day", level: "Awareness", modes: "Classroom · Online · In-house", slug: "health-and-safety" },
  { cat: areas[0], title: "Risk assessment", dur: "2 days", level: "Intermediate", modes: "Classroom · Virtual · In-house", slug: "health-and-safety" },
  { cat: areas[0], title: "Working at height", dur: "1 day", level: "Awareness", modes: "Classroom · In-house", slug: "work-at-height" },
  { cat: areas[0], title: "Confined space entry", dur: "1 day", level: "Intermediate", modes: "Classroom · In-house", slug: "health-and-safety" },
  { cat: areas[0], title: "ISO 45001 internal auditor", dur: "3 days", level: "Advanced", modes: "Classroom · Virtual", slug: "iso-45001" },
  { cat: areas[1], title: "Environmental awareness", dur: "1 day", level: "Awareness", modes: "Online · Classroom · In-house", slug: "iso-14001" },
  { cat: areas[1], title: "Waste management", dur: "1 day", level: "Intermediate", modes: "Classroom · In-house", slug: "iso-14001" },
  { cat: areas[1], title: "ISO 14001 internal auditor", dur: "3 days", level: "Advanced", modes: "Classroom · Virtual", slug: "iso-14001" },
  { cat: areas[2], title: "Fire safety awareness", dur: "1 day", level: "Awareness", modes: "Classroom · In-house", slug: "fire-safety-awareness" },
  { cat: areas[2], title: "Fire safety & emergency response", dur: "5 days", level: "Professional", modes: "Blended", slug: "fire-emergency-response" },
  { cat: areas[3], title: "First aid at work", dur: "1 day", level: "Awareness", modes: "Classroom · In-house", slug: "first-aid" },
  { cat: areas[4], title: "Authorised gas tester", dur: "Job-based", level: "Competency", modes: "Classroom", slug: "competency-programmes" },
  { cat: areas[4], title: "Forklift operator", dur: "Job-based", level: "Competency", modes: "Classroom · In-house", slug: "competency-programmes" },
  { cat: areas[5], title: "Pakistan HSE laws overview", dur: "1 day", level: "Awareness", modes: "Virtual · In-house", slug: "health-and-safety" },
  { cat: areas[6], title: "Safety leadership for managers", dur: "1 day", level: "Professional", modes: "In-house", slug: "health-and-safety" },
];

const dots: Record<string, string> = { [areas[0]]: "#1f6fb2", [areas[1]]: "#2e9e5b", [areas[2]]: "#d7263d", [areas[3]]: "#1b8a8a", [areas[4]]: "#f2b705", [areas[5]]: "#0b2545", [areas[6]]: "#3fa7d6" };

const methods = [
  ["Online", "Learn at your own pace, anytime.", ["Self-paced modules", "Online quizzes", "Certificate on completion"], "Individuals", "classroom"],
  ["Virtual", "Live trainer, joined from anywhere.", ["Live sessions", "Q&A with the trainer", "Group exercises"], "Remote teams", "video"],
  ["In-house", "We bring the course to your site.", ["Your equipment and hazards", "Flexible shifts", "Whole-team training"], "Companies", "building"],
  ["Classroom", "Learn with others at an OSHEAN centre.", ["Hands-on practicals", "Trainer support", "Networking"], "Individuals & groups", "people"],
] as const;

const sessions = [
  ["14", "JAN", "Fire safety awareness", "Fire safety & emergency", "Classroom · Lahore", "Seats available"],
  ["20", "JAN", "Risk assessment", "Occupational health & safety", "Virtual · Online", "Seats available"],
  ["27", "JAN", "Authorised gas tester", "Competency skills-based", "Classroom · Karachi", "Few seats left"],
  ["03", "FEB", "First aid at work", "First aid & medical response", "Classroom · Islamabad", "Seats available"],
  ["10", "FEB", "ISO 14001 internal auditor", "Environment & sustainability", "Virtual · Online", "Seats available"],
  ["17", "FEB", "Safety leadership for managers", "Soft skills & HR", "In-house · On request", "Group booking"],
];

const faqs: [string, string][] = [
  ["Who can join a course?", "Awareness courses are open to everyone. Intermediate and advanced courses list their entry requirements on the course page."],
  ["Can you train our whole team at our site?", "Yes. In-house training is planned around your sites, shifts and risks. Request a training proposal."],
  ["How do I book and pay?", "Book a seat online or send an enquiry. We confirm the date, fee and payment options, including invoicing for companies."],
  ["What certificate will I receive?", "A certificate with a unique number and QR code, so anyone can check it online."],
  ["Are courses offered in Urdu?", "Delivery language is confirmed per course and session. Ask our training team when you book."],
];

export default function Page() {
  return (
    <>
      <TrainingHero areas={areas} />

      <Section id="how" accent="amber" eyebrow="How it works" title="Four simple steps from course to certificate">
        <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-4">
          {([["Choose", "Find a course by area, method or date.", "search"], ["Book", "Reserve a seat online or ask us for a group booking.", "calendar"], ["Learn", "Classroom, online, virtual or at your site.", "people"], ["Get certified", "Pass the assessment and receive a QR-verified certificate.", "award"]] as [string, string, IconName][]).map(([t, d, ic], i) => (
            <li key={t} className="relative">
              {i < 3 && <span className="absolute left-14 right-[-2rem] top-5 hidden h-px bg-[#f1d98a] md:block" />}
              <span className={`relative mb-3 flex size-10 items-center justify-center rounded-full border border-amber ${i === 3 ? "bg-amber text-navy" : "bg-white text-navy"}`}><Icon name={ic} size={17} /></span>
              <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-muted">Step {i + 1}</p>
              <p className="mb-1 font-display text-lg font-bold text-navy">{t}</p>
              <p className="m-0 max-w-[220px] text-[13px] leading-snug text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="areas" tone="cream" accent="amber" eyebrow="Training areas" title="Browse courses by area" lead="Pick an area to see its courses. Every card shows length, level and how you can take it.">
        <FilterTabs
          cats={areas}
          allLabel="All areas"
          allLimit={8}
          min={230}
          dots={dots}
        >
          {catalogue.map((c) => (
            <div data-cat={c.cat} key={c.title} className="flex flex-col gap-2 rounded-xl border border-[#f1e4b8] bg-white p-5" style={{ borderTop: `3px solid ${dots[c.cat]}` }}>
              <p className="m-0 flex items-center gap-2 text-[11px] font-semibold" style={{ color: dots[c.cat] }}><span className="size-1.5 rounded-full" style={{ background: dots[c.cat] }} />{c.cat}</p>
              <h3 className="m-0 font-display text-lg font-bold leading-snug text-navy">{c.title}</h3>
              <p className="m-0 flex flex-wrap gap-2 text-xs"><span className="inline-flex items-center gap-1 rounded-md bg-[#fef3d2] px-2 py-1 font-semibold text-amber-dark"><Icon name="clock" size={12} />{c.dur}</span><span className="rounded-md bg-[#eef1f6] px-2 py-1 font-semibold text-navy">{c.level}</span></p>
              <p className="m-0 text-[12px] text-muted">{c.modes}</p>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
                <Link href={`/training/${c.slug}`} className="text-sm font-semibold !text-navy">View course →</Link>
                <Link href="/contact#message" className="btn btn-amber !min-h-[34px] !px-4 !text-[13px]">Book</Link>
              </div>
            </div>
          ))}
        </FilterTabs>
        <p className="mb-0 mt-8 text-center"><Link href="/search" className="btn btn-navy">View the full course catalogue</Link></p>
      </Section>

      <Section id="methods" accent="amber" eyebrow="Training methods" title="Learn the way that suits you" lead="Every course lists the methods it is offered in." tone="mist">
        <Grid min={250}>
          {methods.map(([t, d, pts, best, icon]) => (
            <div key={t} className="flex flex-col gap-2 rounded-2xl border border-[#dbe6f0] bg-white p-6 shadow-soft">
              <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-[#e3eef8] text-blue-dark"><Icon name={icon} size={22} /></span>
              <h3 className="m-0 font-display text-xl font-bold text-navy">{t}</h3>
              <p className="m-0 mb-2 text-[14px] text-muted">{d}</p>
              <Checks items={[...pts]} />
              <p className="mb-0 mt-auto border-t border-line pt-3 text-[13px] text-muted">Best for: <b className="text-navy">{best}</b></p>
            </div>
          ))}
        </Grid>
      </Section>

      <section id="organisations" className="bg-navy dots text-white">
        <div className="wrap flex flex-wrap items-center gap-12 py-12 md:py-16">
          <div className="min-w-0 flex-[1_1_340px]">
            <Eyebrow accent="amber" onDark>For organisations</Eyebrow>
            <h2 className="h2 mb-4 !text-white">Training your whole workforce?</h2>
            <p className="mb-6 text-[#c5d2de]">From ten workers to ten sites — we plan, deliver and record training for your entire team.</p>
            <div className="flex flex-wrap gap-3"><Link href="/contact#message" className="btn btn-amber">Request a training proposal</Link><Link href="/contact" className="btn btn-ghost">Talk to us</Link></div>
          </div>
          <div className="grid min-w-0 flex-[1_1_480px] gap-4 sm:grid-cols-2">
            {([["01", "Needs analysis", "We look at your sites, roles and risks.", "search"], ["02", "Tailored plan", "A training matrix for every role.", "clipboard"], ["03", "On-site delivery", "At your site, around your shifts.", "building"], ["04", "Records & reports", "Attendance, results and certificates in one report.", "file"]] as [string, string, string, IconName][]).map(([n, t, d, ic]) => (
              <div key={t} className="flex gap-3 rounded-xl border border-[#1d416f] bg-navy-2 p-5">
                <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-amber text-navy"><Icon name={ic} size={20} /></span>
                <span><span className="text-[11px] font-bold text-amber">{n}</span><b className="block font-display">{t}</b><span className="text-[13px] leading-snug text-[#c5d2de]">{d}</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="calendar" accent="amber" eyebrow="Training calendar" title="Upcoming public sessions" lead="Dates for classroom and virtual courses. In-house dates are set with you.">
        <FilterTabs cats={["February", "March"]} allLabel="January" list headerAction={<Link href="/contact#message" className="flex items-center gap-1.5 text-[12px] font-semibold !text-navy"><Icon name="download" size={13} />Download calendar</Link>}>
          {sessions.map(([d, m, t, area, where, seats]) => (
            <div data-cat={m === "JAN" ? "January" : "February"} key={t} className="flex flex-wrap items-center gap-5 border-b border-line p-4 last:border-0">
              <span className="flex w-14 flex-none flex-col items-center rounded-lg bg-navy py-2 text-white"><b className="font-display text-xl leading-none">{d}</b><span className="text-[10px] tracking-wider text-amber">{m}</span></span>
              <div className="min-w-0 flex-[2_1_240px]"><h3 className="m-0 font-display text-base font-bold text-navy">{t}</h3><p className="m-0 flex items-center gap-1.5 text-[12px] text-muted"><span className="size-1.5 rounded-full" style={{ background: dots[area] ?? "#f2b705" }} />{area}</p></div>
              <p className="m-0 flex-[1_1_160px] text-[13px] text-muted"><b className="block text-navy">{where.split(" · ")[0]}</b>{where.split(" · ")[1]}</p>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${seats === "Few seats left" ? "bg-[#ffe9d6] text-rust-dark" : seats === "Group booking" ? "bg-[#e3eef8] text-blue-dark" : "bg-[#dff3e7] text-green-dark"}`}>{seats}</span>
              <Link href="/contact#message" className="btn btn-outline !min-h-[38px] !text-[13px]">Book a seat</Link>
            </div>
          ))}
        </FilterTabs>
        <p className="mb-0 mt-5 text-sm text-muted">Dates, venues and seats shown are samples for layout. They will be replaced by the real calendar.</p>
      </Section>

      <Section id="assessment" tone="mist" accent="amber" eyebrow="Training assessment" title="Fair, clear and on record">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <ul className="m-0 list-none border-t border-line-2 p-0">
            {([["Online knowledge test", "Multiple-choice questions at the end of the course.", "classroom"], ["Practical assessment", "Show the skill: use the equipment, run the drill.", "helmet"], ["Result & feedback", "Your score and areas to improve, in writing.", "chat"], ["Certificate with QR", "A unique number anyone can check online.", "qr"]] as [string, string, IconName][]).map(([t, d, ic]) => (
              <li key={t} className="flex items-center gap-4 border-b border-line-2 py-4"><span className="flex size-10 flex-none items-center justify-center rounded-lg bg-[#fef3d2] text-amber-dark"><Icon name={ic} size={20} /></span><span><b className="block font-display text-navy">{t}</b><span className="text-[14px] text-muted">{d}</span></span></li>
            ))}
          </ul>
          <div className="rounded-2xl border-t-4 border-amber bg-white p-7 shadow-soft">
            <h3 className="mb-2 flex items-center gap-3 font-display text-xl font-bold text-navy"><span className="flex size-10 items-center justify-center rounded-lg bg-navy text-amber"><Icon name="qr" size={20} /></span>Verify a certificate</h3>
            <p className="mb-4 text-sm text-muted">Employers and learners can check any OSHEAN certificate in seconds.</p>
            <form action="/verify">
              <label className="mb-3 flex flex-col gap-1.5 text-sm font-semibold text-navy">Certificate number<input name="n" placeholder="OSH-2027-000123" className="min-h-[46px] rounded-lg border border-line-2 px-3 text-[15px] font-normal" /></label>
              <button type="submit" className="btn btn-navy w-full">Check certificate</button>
            </form>
            <p className="mb-0 mt-3 text-xs text-muted">Or scan the QR code printed on the certificate.</p>
          </div>
        </div>
      </Section>

      <section id="faqs" className="bg-white">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow accent="amber">FAQs</Eyebrow>
            <h2 className="h2 mb-4">Questions before you book</h2>
            <p className="text-sm text-muted">Can’t find your answer? <Link href="/contact" className="font-semibold">Contact our training team →</Link></p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaStrip tone="amber" title="Not sure which course is right?" ctas={[{ label: "Get course advice", href: "/contact#message", variant: "navy" }, { label: "See the calendar", href: "#calendar", variant: "outline" }]} />
    </>
  );
}
