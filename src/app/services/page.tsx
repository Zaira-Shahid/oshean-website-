import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import Icon, { type IconName } from "@/components/Icon";
import { Eyebrow, FactsStrip, Feature, Grid, OnThisPage, RowItem, SampleNote, Section } from "@/components/Blocks";
import { ServicesHero } from "@/components/Heroes";

export const metadata: Metadata = { title: "Services", description: "Testing, inspection, auditing, consulting and assurance from competent people with calibrated equipment." };

type Item = [string, string, IconName];
const testing: Item[] = [["Workplace monitoring", "Noise, light, heat stress, dust and vibration.", "pulse"], ["Ambient air & stack emissions", "Gases and particulates against national limits.", "wind"], ["Water & wastewater", "Drinking water, effluent and process water analysis.", "drop"], ["Electrical safety tests", "Earthing, insulation resistance and RCD tests.", "bolt"], ["Fire equipment tests", "Hydrant flow, pump, alarm and extinguisher tests.", "fire"], ["Occupational health tests", "Hearing (audiometry) and lung function checks.", "pulse"]];
const inspection: Item[] = [["Lifting equipment", "Cranes, hoists, slings and shackles.", "hook"], ["Pressure vessels & boilers", "Visual, thickness and pressure checks.", "gauge"], ["Scaffolding & platforms", "Before use and at set intervals.", "ladder"], ["Fire protection systems", "Alarms, sprinklers, hydrants, extinguishers.", "fire"], ["Electrical installations", "Panels, cabling and thermal imaging.", "bolt"], ["Site HSE inspections", "Planned and unannounced site walks.", "helmet"]];
const audits: Item[] = [["ISO 45001 · 14001 · 9001", "Internal and gap audits against each standard.", "verified"], ["Legal compliance", "Check against Pakistan HSE and environmental law.", "file"], ["Fire safety audits", "Fire risk, means of escape and emergency readiness.", "fire"], ["Supplier & contractor audits", "Second-party audits of your supply chain.", "handshake"], ["Process safety audits", "For oil & gas, chemical and power sites.", "gauge"], ["Integrated QHSE audits", "One audit across quality, health, safety and environment.", "clipboard"]];
const consulting: Item[] = [["Management systems", "ISO 45001, 14001 and 9001 set-up.", "clipboard"], ["Risk assessment & HIRA", "Hazards, risks and controls register.", "alert"], ["Environmental studies", "Support for IEE and EIA.", "leaf"], ["Emergency response plans", "Fire, spill, medical and evacuation.", "fire"], ["HSE policies & procedures", "Written for your operation.", "file"], ["Safety culture programmes", "Leadership walks and engagement.", "people"]];
const assurance: Item[] = [["ESG & sustainability data", "Checks on reported HSE and environmental figures.", "leaf"], ["HSE performance verification", "Is your incident and KPI data complete and accurate?", "pulse"], ["Supplier assurance", "Ongoing checks that suppliers meet your standards.", "box"], ["Contractor prequalification", "Screen contractors before they come on site.", "verified"], ["Third-party monitoring", "Independent eyes on donor and government projects.", "inspect"], ["Project HSE oversight", "Assurance across the life of a major project.", "building"]];

const industries = ["Oil & gas", "Construction", "Manufacturing", "Textile", "Energy & power", "Chemical & pharmaceutical", "Food & beverage", "Healthcare", "Logistics & warehousing", "Government & development projects"];

const faqs: [string, string][] = [
  ["Can you work at sites outside the big cities?", "Yes. Tell us the site location when you request a quote and we will plan travel and access."],
  ["Do you issue ISO certificates?", "No. We do not certify a system we helped to build. Certification audits are carried out only through an accredited certification body."],
  ["Are your inspectors and auditors qualified?", "Each discipline is covered by qualified engineers, inspectors and auditors. Competence records are available on request."],
  ["Can we book a yearly inspection or testing programme?", "Yes. Inspection can be a one-off job or a scheduled programme."],
  ["How quickly can you start?", "We send a scope and price within 2 working days of your enquiry. Start dates depend on scope and site access."],
];

const reqBtn = (label: string) => <Link href="#quote" className="btn btn-brand">{label}</Link>;

export default function Page() {
  return (
    <>
      <ServicesHero />
      <OnThisPage rule="rule5" items={[["Testing", "testing"], ["Inspection", "inspection"], ["Auditing", "auditing"], ["Consulting", "consulting"], ["Assurance", "assurance"], ["How we work", "how"], ["Impartiality", "impartiality"], ["Industries", "industries"], ["Request a quote", "quote"], ["FAQs", "faqs"]]} />

      <Section id="testing" tone="sky" accent="sky" icon="flask" eyebrow="Service 01 · Testing" title="Testing" lead="Know the real level of risk. We measure workplace exposure, emissions and equipment performance — and show results against legal limits." action={reqBtn("Request testing")}>
        <Grid min={330}>{testing.map(([t, d, ic]) => <Feature key={t} title={t} text={d} icon={ic} />)}</Grid>
        <FactsStrip items={[["You receive", "Test report with results vs limits"], ["Typical turnaround", "5–10 working days*"], ["Methods", "National limits (NEQS) and ISO methods"], ["Laboratory", "[Partner lab · ISO/IEC 17025 status]"]]} />
      </Section>

      <Section id="inspection" accent="blue" icon="inspect" eyebrow="Service 02 · Inspection" title="Inspection" lead="Independent inspections of equipment, systems and sites — so you know what is safe to use today and what needs action." action={reqBtn("Request inspection")}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <ul className="m-0 list-none border-t border-line p-0">{inspection.map(([t, d, ic]) => <RowItem key={t} title={t} text={d} icon={ic} />)}</ul>
          <div className="relative pb-8">
            <div className="overflow-hidden rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
              <p className="m-0 flex items-center justify-between bg-navy px-5 py-3 text-sm font-bold text-white">Inspection report <span className="text-xs font-normal text-[#9fb3c8]">IR-2027-0457</span></p>
              <dl className="m-0 px-5 py-2 text-[13px]">
                {[["Equipment", "Overhead crane, 10 t"], ["Location", "[Client site], Karachi"], ["Standard", "Manufacturer + national rules"], ["Inspector", "[Name], competent person"], ["Next inspection", "6 months"]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-line py-2 last:border-0"><dt className="text-muted">{k}</dt><dd className="m-0 font-semibold text-navy">{v}</dd></div>)}
              </dl>
              <p className="mx-5 mb-3 flex items-center justify-between rounded-lg bg-green-soft p-3 text-sm font-bold text-green-dark"><span className="flex items-center gap-2"><Icon name="check" size={16} />Safe to use</span><span className="text-xs font-normal">2 minor observations</span></p>
              <div className="grid grid-cols-3 gap-2 px-5 pb-5">{[1, 2, 3].map((n) => <span key={n} className="flex h-14 items-center justify-center rounded-lg bg-[#dce6ee] text-xs text-[#3d5166]">Photo</span>)}</div>
            </div>
            <div className="absolute -bottom-0 left-2 w-44 -rotate-3 rounded-xl bg-green p-4 text-white shadow-xl"><p className="m-0 text-[10px] font-bold tracking-widest">INSPECTED</p><p className="m-0 font-display text-lg font-bold">Safe to use</p><p className="m-0 text-[11px] opacity-90">Next due: Jun 2027</p></div>
            <p className="mb-0 mt-3 text-right text-xs text-muted">Sample report and equipment tag</p>
          </div>
        </div>
        <FactsStrip items={[["You receive", "Report, photos and equipment tag"], ["Typical turnaround", "Report within 48 hours*"], ["Frequency", "One-off or scheduled programme"], ["Inspection body", "[ISO/IEC 17020 status]"]]} />
      </Section>

      <Section id="auditing" tone="navy" icon="clipboard" eyebrow="Service 03 · Auditing" title="Auditing" lead="Clear, evidence-based audits. Every finding is graded by risk and comes with a corrective action plan your team can follow." action={reqBtn("Request auditing")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audits.map(([t, d], i) => (
            <div key={t} className="rounded-xl border border-[#1d416f] bg-navy-2 p-5">
              <p className="mb-2 text-[11px] font-bold tracking-widest text-[#8ec1ea]">A{i + 1}</p>
              <h3 className="mb-1 font-display text-[17px] font-bold text-white">{t}</h3>
              <p className="m-0 text-[13px] leading-snug text-[#c5d2de]">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-[#1d416f] bg-[#0e2a4d] p-5">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8ec1ea]">How findings are graded</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[["Critical", "Stop work and fix now", "border-t-red"], ["Major", "Fix within 30 days", "border-t-brand"], ["Minor", "Fix at next review", "border-t-amber"], ["Observation", "Good practice to add", "border-t-sky-brand"]].map(([t, d, c]) => (
              <div key={t} className={`rounded-lg border-t-4 bg-white px-4 py-3 ${c}`}><p className="m-0 font-display text-[15px] font-bold text-navy">{t}</p><p className="m-0 text-[12px] text-muted">{d}</p></div>
            ))}
          </div>
        </div>
        <p className="mb-0 mt-5 flex max-w-3xl items-start gap-2 text-[13px] text-[#c5d2de]"><Icon name="lock" size={15} className="mt-0.5 flex-none" /><span>Impartiality: we do not certify a system we helped to build. Certification audits are carried out only through an accredited certification body.</span></p>
      </Section>

      <Section id="consulting" tone="peach" accent="rust" icon="bulb" eyebrow="Service 04 · Consulting" title="Consulting" lead="Practical HSE systems built for how your site really works — not paperwork that sits on a shelf." action={reqBtn("Request consulting")}>
        <div className="rounded-2xl border border-[#f4dcc8] bg-white p-6 shadow-soft">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-rust">Our four-phase approach</p>
          <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-4">
            {[["Assess", "Gap analysis, site visits and interviews."], ["Design", "Policies, procedures and risk registers."], ["Implement", "Training, roll-out and on-site coaching."], ["Verify", "Internal audit and readiness check."]].map(([t, d], i) => (
              <li key={t} className="relative">
                {i < 3 && <span className="absolute left-10 right-[-1.5rem] top-4 hidden h-px bg-[#f4c9a8] md:block" />}
                <span className={`relative mb-3 flex size-8 items-center justify-center rounded-full border border-brand text-sm font-bold ${i === 0 ? "bg-brand text-white" : "bg-white text-navy"}`}>{i + 1}</span>
                <p className="mb-1 font-display font-bold text-navy">{t}</p>
                <p className="m-0 text-[13px] leading-snug text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {consulting.map(([t, d, ic]) => (
            <div key={t} className="flex items-center gap-3 rounded-xl border border-[#f4dcc8] bg-white p-4">
              <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-[#fff3ea] text-brand"><Icon name={ic} size={18} /></span>
              <div><p className="m-0 font-display text-[14px] font-bold text-navy">{t}</p><p className="m-0 text-[12px] text-muted">{d}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="assurance" tone="mist" accent="slate" icon="shield" eyebrow="Service 05 · Assurance" title="Assurance" lead="Independent confirmation that your HSE, ESG and supplier information is accurate — for boards, clients, lenders and donors." action={reqBtn("Request assurance")}>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ol className="m-0 list-none border-t border-line p-0">
            {assurance.map(([t, d], i) => (
              <li key={t} className="flex items-start gap-4 border-b border-line py-3">
                <span className="w-6 pt-0.5 font-display text-xs font-bold text-muted">0{i + 1}</span>
                <div><p className="m-0 font-display text-[15px] font-bold text-navy">{t}</p><p className="m-0 text-[13px] text-muted">{d}</p></div>
              </li>
            ))}
          </ol>
          <div>
            <div className="rounded-2xl border border-line bg-white p-3 shadow-soft">
              <div className="rounded-xl border border-line-2 p-5">
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Independent assurance statement</p>
                <h3 className="mb-3 mt-1 font-display text-xl font-bold text-navy">HSE performance data · FY 2026</h3>
                <span className="mb-1.5 block h-1.5 rounded bg-[#e3e9f0]" /><span className="mb-4 block h-1.5 w-2/3 rounded bg-[#e3e9f0]" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-mist p-3"><p className="m-0 text-[10px] text-muted">Scope</p><p className="m-0 text-[13px] font-semibold text-navy">4 sites, 12 KPIs</p></div>
                  <div className="rounded-lg bg-mist p-3"><p className="m-0 text-[10px] text-muted">Level</p><p className="m-0 text-[13px] font-semibold text-navy">Limited assurance</p></div>
                </div>
                <div className="mt-5 flex items-end justify-between"><div><span className="block h-px w-24 bg-navy" /><p className="m-0 mt-1 text-[10px] text-muted">Lead assurer</p></div><span className="flex items-center gap-1 rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-green-dark"><Icon name="check" size={12} strokeWidth={3} />Verified</span></div>
              </div>
            </div>
            <p className="mb-0 mt-2 text-right text-xs text-muted">Sample statement</p>
          </div>
        </div>
      </Section>

      <section id="how" className="bg-mist">
        <div className="wrap pb-14 pt-4">
          <Eyebrow accent="rust">How we work</Eyebrow>
          <h2 className="h2">One simple process for every service</h2>
          <p className="lead mt-3 max-w-xl">Whatever you need — a single test or a year-long programme — the steps are the same.</p>
          <ol className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {([["Enquiry", "Tell us the site, service and deadline.", "phone"], ["Scope & quote", "Clear scope, price and dates within 2 working days.*", "file"], ["On site", "Competent team with calibrated equipment.", "helmet"], ["Report", "Findings, photos and actions in one report.", "clipboard"], ["Follow-up", "Close-out checks and a plan for next time.", "target"]] as [string, string, IconName][]).map(([t, d, ic], i) => (
              <li key={t} className="relative rounded-xl border border-[#dbe6f0] bg-white p-5 shadow-soft">
                <span className="absolute right-4 top-3 font-display text-2xl font-extrabold text-[#e3e9f0]">{i + 1}</span>
                <span className="mb-4 flex size-9 items-center justify-center rounded-lg bg-navy text-white"><Icon name={ic} size={18} /></span>
                <p className="mb-1 font-display font-bold text-navy">{t}</p>
                <p className="m-0 text-[13px] leading-snug text-muted">{d}</p>
              </li>
            ))}
          </ol>
          <SampleNote>* Turnaround times on this page are samples for layout and will be confirmed per service.</SampleNote>
        </div>
      </section>

      <section id="impartiality" className="bg-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <Eyebrow accent="rust">Quality & impartiality</Eyebrow>
            <h2 className="h2 mb-6">Results you can rely on</h2>
            <ul className="m-0 list-none border-t border-line p-0">
              {([["Impartial", "No conflicts of interest. We declare and manage any links with a client.", "lock"], ["Competent people", "Qualified engineers, inspectors and auditors for each discipline.", "people"], ["Calibrated equipment", "Instruments calibrated on schedule, with records kept.", "gauge"], ["Confidential", "Your data and reports stay with you and are stored securely.", "shield"]] as [string, string, IconName][]).map(([t, d, ic]) => (
                <li key={t} className="flex items-center gap-3 border-b border-line py-3.5">
                  <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={ic} size={18} /></span>
                  <div><p className="m-0 font-display text-[15px] font-bold text-navy">{t}</p><p className="m-0 text-[13px] text-muted">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-14">
            <h3 className="mb-1 font-display text-lg font-bold text-navy">Accreditation & registration</h3>
            <p className="mb-4 text-[13px] text-muted">Logos appear only once each accreditation is confirmed in writing.</p>
            <div className="flex flex-col gap-3">
              {[["ISO/IEC 17025", "Testing laboratory · status to be confirmed"], ["ISO/IEC 17020", "Inspection body · status to be confirmed"], ["Certification partner", "[Accredited certification body]"], ["SECP", "Registered organisation in Pakistan"]].map(([t, d]) => (
                <div key={t} className="flex items-center gap-4 rounded-xl border border-dashed border-[#c8d6e3] bg-[#f7fafd] p-3.5">
                  <span className="flex h-10 w-16 flex-none items-center justify-center rounded bg-[#dce6ee] text-[11px] text-[#3d5166]">[Logo]</span>
                  <div><p className="m-0 text-[14px] font-bold text-navy">{t}</p><p className="m-0 text-[12px] text-muted">{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section id="industries" tone="navy" accent="rust" eyebrow="Industries" title="Trusted across high-risk industries" action={<Link href="/industries" className="text-sm font-bold !text-brand">See industry solutions →</Link>}>
        <div className="flex flex-wrap gap-2.5">{industries.map((i) => <span key={i} className="rounded-full border border-[#1d416f] bg-navy-2 px-4 py-2 text-[13px] font-medium text-white">{i}</span>)}</div>
      </Section>

      <section id="quote" className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <div className="grid overflow-hidden rounded-[20px] border border-line bg-white shadow-soft lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-navy p-8 text-[#e6edf4]">
              <Eyebrow accent="rust">Request a quote</Eyebrow>
              <h2 className="mb-3 font-display text-3xl font-extrabold leading-tight text-white">Tell us what you need</h2>
              <p className="mb-6 text-[14px] text-[#c5d2de]">We reply with a clear scope and price within 2 working days.*</p>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8ec1ea]">For inspection, please have ready</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[13px]">
                {["List of equipment or systems", "Last inspection date, if known", "Site access and safety rules"].map((c) => <li key={c} className="flex items-center gap-2"><Icon name="check" size={14} strokeWidth={3} className="text-brand" />{c}</li>)}
              </ul>
              <div className="mt-8 flex flex-col gap-2 border-t border-[#1d416f] pt-5 text-[13px]">
                <span className="flex items-center gap-2"><Icon name="phone" size={14} />[Phone number]</span>
                <span className="flex items-center gap-2"><Icon name="file" size={14} />[services@email]</span>
              </div>
            </div>
            <div>
              <EnquiryForm
                tone="plain"
                kind="Services quote"
                chips={{ name: "service", label: "Which service?", options: ["Testing", "Inspection", "Auditing", "Consulting", "Assurance"] }}
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "company", label: "Company" },
                  { name: "email", label: "Work email", type: "email", required: true },
                  { name: "phone", label: "Phone", type: "tel" },
                  { name: "city", label: "Site city", placeholder: "e.g. Karachi, Lahore, Dubai" },
                  { name: "when", label: "When do you need it?", type: "select", options: ["Within 2 weeks", "Within a month", "Within 3 months", "Planning ahead"] },
                  { name: "message", label: "What should we inspect?", type: "textarea", placeholder: "e.g. 6 overhead cranes and 40 lifting slings" },
                ]}
                submit="Send request →"
                note="Your details are used only to prepare your quote."
              />
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <Eyebrow accent="rust">FAQs</Eyebrow>
            <h2 className="h2">Questions about our services</h2>
            <p className="mt-4 text-[14px] text-muted">Need something else? <Link href="/contact" className="font-bold !text-rust">Talk to an expert →</Link></p>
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
    </>
  );
}
