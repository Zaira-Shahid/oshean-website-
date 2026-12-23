import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import Icon, { type IconName } from "@/components/Icon";
import { Checks, Eyebrow, InfoCard, NumberList, OnThisPage, SampleNote, Section } from "@/components/Blocks";
import { IndustryHero } from "@/components/Heroes";
import { IndustryExplorer } from "@/components/IndustryExplorer";

export const metadata: Metadata = { title: "Industry solutions", description: "Industries we serve, manpower supply, outsourcing and HSE equipment supply." };

const industries = ["Oil & gas", "Construction", "Manufacturing", "Textile", "Energy & power", "Chemical & pharma", "Food & beverage", "Logistics & warehousing"];

const manpower = [["HSE officers", "Certified, 3+ years on site"], ["HSE managers", "Lead site HSE teams"], ["Safety supervisors", "Shift and area supervision"], ["Fire watchers", "Hot work cover"], ["Hole watchers", "Confined space standby"], ["Authorised gas testers", "Gas testing before entry"], ["First aiders & paramedics", "On-site medical cover"], ["Environmental officers", "Monitoring and compliance"]];

const plans = [
  { name: "Fully managed", tag: "Most chosen", text: "We run it all", items: ["Dedicated HSE manager", "On-site HSE officers", "Policies & procedures", "Training plan & records", "Monthly KPI report", "Internal audits", "Emergency drills", "24/7 incident support"] },
  { name: "Co-managed", text: "We work with your team", items: ["Policies & procedures", "Training plan & records", "Monthly KPI report", "Internal audits", "Emergency drills"] },
  { name: "On-demand", text: "Expert help when needed", items: ["Policies & procedures", "Internal audits", "Emergency drills"] },
];

const eqIcons: IconName[] = ["helmet", "fire", "gauge", "hook", "pulse", "alert", "drop", "gauge"];
const matrix: [string, boolean, boolean, boolean][] = [["Dedicated HSE manager", true, true, false], ["On-site HSE officers", true, false, false], ["Policies & procedures", true, true, true], ["Training plan & records", true, true, false], ["Monthly KPI report", true, true, true], ["Internal audits", true, true, true], ["Emergency drills", true, false, false], ["24/7 incident support", true, false, false]];

const equipment = [
  ["Personal protective equipment", "Helmets, gloves, eyewear, footwear, coveralls", "PPE range"],
  ["Fire safety equipment", "Extinguishers, alarms, hose reels, suppression", "extinguishers and alarm panel"],
  ["Gas detection", "Single and multi-gas detectors, calibration", "portable gas detector"],
  ["Height & rescue", "Harnesses, lanyards, tripods, rescue kits", "harness and tripod"],
  ["First aid & medical", "First aid kits, stretchers, AEDs, eye wash", "first aid station"],
  ["Signage & barricades", "Safety signs, barriers, cones, tags", "safety signs on site"],
  ["Spill & environmental", "Spill kits, absorbents, bunds", "spill kit"],
  ["Monitoring instruments", "Noise, light, heat stress and air meters", "sound level meter"],
];

const results = [
  ["Oil & gas", "Shutdown HSE team", "60+", "HSE staff deployed · 0 lost-time injuries", "HSE officers, gas testers and fire watchers for a refinery turnaround."],
  ["Manufacturing", "Outsourced HSE department", "3", "plants managed · 40% fewer incidents", "A fully managed HSE function across three factories."],
  ["Construction", "Equipment and inspection", "1,200", "harnesses supplied · 100% inspected and tagged", "Supply, inspection and tagging of fall-protection kit."],
];

const faqs: [string, string][] = [
  ["Are your HSE staff qualified and checked?", "Yes. Every person goes through five checks before reaching your site: CV screening, qualification verification at source, a practical competence test, a medical fitness check and a site induction."],
  ["How quickly can you supply manpower?", "Urgent cover can be deployed in 48–72 hours*. Shutdowns and projects are planned with you in advance."],
  ["Can you replace someone who is not a good fit?", "Yes. Fast replacement is part of our manpower service."],
  ["Do you supply equipment outside Pakistan?", "Tell us the destination in your requirement and we will confirm what we can supply."],
  ["Can outsourcing start small?", "Yes. Start with on-demand expert help, then move to co-managed or fully managed as you need."],
];

export default function Page() {
  return (
    <>
      <IndustryHero />
      <OnThisPage items={[["Industries", "industries"], ["Manpower", "manpower"], ["Outsourcing", "outsourcing"], ["Equipment", "equipment"], ["Results", "results"], ["Discuss a requirement", "discuss"], ["FAQs", "faqs"]]} />

      <Section id="industries" accent="green" icon="factory" eyebrow="Solution 01 · Industries we serve" title="Industries we serve" lead="Pick your industry to see the main risks and what we provide — training, services, people and equipment in one plan.">
        <IndustryExplorer />
        <p className="mb-0 mt-5"><Link href="/services" className="link-arrow">See our testing, inspection and audit services →</Link></p>
      </Section>

      <Section id="manpower" tone="navy" icon="people" eyebrow="Solution 02 · Manpower supply" title="Manpower supply" lead="Certified HSE professionals for your sites and projects — screened, tested and ready to work from day one." action={<Link href="#discuss" className="btn btn-brand">Discuss manpower</Link>}>
        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{manpower.map(([t, d]) => <InfoCard key={t} dark icon="helmet" title={t} text={d} tag="Available" />)}</div>
          <div className="h-fit rounded-xl border border-[#1d416f] bg-navy-2 p-6">
            <h3 className="mb-1 font-display text-lg font-bold">How we vet every person</h3>
            <p className="mb-2 text-xs text-[#9fb3c8]">Five checks before anyone reaches your site.</p>
            <NumberList items={["CV and experience screened", "Qualifications verified at source", "Practical competence test", "Medical fitness check", "Site induction before deployment"]} />
          </div>
        </div>
        <div className="mt-5 grid overflow-hidden rounded-xl border border-[#1d416f] bg-navy-2 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr_1fr]">
          <p className="m-0 flex items-center p-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7fd3a0]">Engagement models</p>
          {[["Shutdowns & turnarounds", "1–8 weeks, large teams"], ["Project-based", "For the life of a project"], ["Long-term contract", "6 months and longer"], ["Urgent cover", "Deployment in 48–72 hours*"]].map(([k, v]) => <p key={k} className="m-0 border-l border-[#1d416f] p-4 text-sm"><b className="block">{k}</b><span className="text-xs text-[#9fb3c8]">{v}</span></p>)}
        </div>
      </Section>

      <Section id="outsourcing" tone="sky" accent="sky" icon="swap" eyebrow="Solution 03 · Outsourcing" title="Outsourcing" lead="Let a specialist team run all or part of your HSE function — with clear reporting, so you stay in control." action={<Link href="#discuss" className="btn btn-brand">Discuss outsourcing</Link>}>
        <div className="grid gap-3 md:grid-cols-3">
          {([["Full HSE department", "We run your HSE function end to end.", "clipboard"], ["Training management", "Plan, deliver and record all training.", "helmet"], ["Permit-to-work coordination", "Issue, track and close permits.", "file"], ["HSE reporting & KPIs", "Monthly dashboards and incident records.", "gauge"], ["Contractor HSE management", "Prequalify and monitor contractors.", "handshake"], ["Environmental programme", "Monitoring, permits and reporting.", "leaf"]] as [string, string, IconName][]).map(([t, d, ic]) => (
            <div key={t} className="flex items-center gap-3 rounded-xl border border-[#dbe6f0] bg-white p-4">
              <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={ic} size={18} /></span>
              <div><p className="m-0 font-display text-[14px] font-bold text-navy">{t}</p><p className="m-0 text-[12px] text-muted">{d}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#cfe3f1] bg-white">
          <table className="w-full min-w-[560px] border-collapse text-center text-[13px]">
            <thead>
              <tr>
                <th className="w-[30%] p-4 text-left align-bottom text-[10px] font-bold uppercase tracking-[0.12em] text-muted">What is included</th>
                {plans.map((p, i) => (
                  <th key={p.name} className={`p-4 align-bottom ${i === 0 ? "bg-navy text-white" : "text-navy"}`}>
                    {p.tag && <span className="mb-1.5 inline-block rounded bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">Most chosen</span>}
                    <span className="block font-display text-[16px] font-bold">{p.name}</span>
                    <span className={`block text-[10px] font-normal ${i === 0 ? "text-[#9fb3c8]" : "text-muted"}`}>{p.text}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map(([row, ...vals]) => (
                <tr key={row as string} className="border-t border-line">
                  <td className="px-4 py-3 text-left font-medium text-navy">{row}</td>
                  {vals.map((v, i) => <td key={i} className={`py-3 ${i === 0 ? "bg-[#f3fafe]" : ""}`}>{v ? <Icon name="check" size={16} strokeWidth={2.5} className="mx-auto text-green" /> : <span className="text-[#b8c4d0]">—</span>}</td>)}
                </tr>
              ))}
              <tr className="border-t border-line">
                <td className="px-4 py-4 text-left text-[11px] text-muted">Monthly fee, based on sites and staff</td>
                {plans.map((p, i) => <td key={p.name} className={`px-3 py-4 ${i === 0 ? "bg-[#f3fafe]" : ""}`}><Link href="#discuss" className={`btn !min-h-[38px] ${i === 0 ? "btn-navy" : "btn-outline"}`}>Get a proposal</Link></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="equipment" tone="peach" accent="rust" icon="box" eyebrow="Solution 04 · HSE equipment supply" title="HSE equipment supply" lead="Certified safety equipment, supplied, installed and serviced by people who also train and inspect." action={<Link href="/contact#message" className="btn btn-outline"><Icon name="file" size={15} />Download catalogue</Link>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {equipment.map(([t, d, ph], i) => (
            <div key={t} className="flex flex-col overflow-hidden rounded-xl border border-[#f4dcc8] bg-white">
              <div className="flex h-36 items-center justify-center bg-[#f7e2d3] px-4 text-center text-[11px] text-[#7a5a45]">Real photo: {ph}</div>
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h3 className="m-0 flex items-start gap-2 font-display text-[14px] font-bold text-navy"><Icon name={eqIcons[i]} size={14} className="mt-0.5 flex-none text-brand" />{t}</h3>
                <p className="m-0 text-[12px] leading-snug text-muted">{d}</p>
                <Link href="#discuss" className="mt-auto pt-2 text-[12px] font-bold !text-rust">Request price →</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-4 rounded-xl bg-navy p-5 text-white sm:grid-cols-2 lg:grid-cols-4">
          {([["Certified products", "Tested to recognised standards", "verified"], ["Supply & install", "Fitted and commissioned on site", "bolt"], ["Inspection & servicing", "Refills, calibration and checks", "search"], ["Framework agreements", "Fixed prices for repeat orders", "file"]] as [string, string, IconName][]).map(([t, d, ic]) => (
            <div key={t} className="flex items-start gap-3"><span className="flex size-8 flex-none items-center justify-center rounded-lg bg-brand text-white"><Icon name={ic} size={16} /></span><p className="m-0 text-[13px] font-bold">{t}<span className="block text-[11px] font-normal text-[#c5d2de]">{d}</span></p></div>
          ))}
        </div>
        <SampleNote>Brand partner logos will be shown only with each brand’s written approval.</SampleNote>
      </Section>

      <Section id="results" accent="green" eyebrow="Results" title="What this looks like on real sites" lead="Sample case studies for layout. Real figures and client names to be added with permission.">
        <div className="grid gap-5 md:grid-cols-3">
          {results.map(([ind, t, big, small, d]) => {
            const [n1, l1] = [big, small.split(" · ")[0]];
            const [n2, l2] = small.split(" · ")[1].match(/^(\S+) (.*)$/)!.slice(1);
            return (
              <div key={t} className="rounded-2xl border border-line bg-white p-6">
                <span className="mb-4 inline-block rounded-full bg-[#dff3e7] px-3 py-1 text-[11px] font-semibold text-green-dark">{ind}</span>
                <h3 className="mb-3 font-display text-lg font-bold text-navy">{t}</h3>
                <div className="mb-3 flex gap-8">
                  <div><p className="m-0 font-display text-3xl font-extrabold text-green">{n1}</p><p className="m-0 text-[11px] text-muted">{l1}</p></div>
                  <div><p className="m-0 font-display text-3xl font-extrabold text-green">{n2}</p><p className="m-0 text-[11px] text-muted">{l2}</p></div>
                </div>
                <p className="mb-4 text-[13px] text-muted">{d}</p>
                <p className="m-0 border-t border-line pt-3 text-[11px] text-muted">[Client name] · shown with permission</p>
              </div>
            );
          })}
        </div>
      </Section>

      <section id="discuss" className="bg-[#f1f7f3]">
        <div className="wrap py-14 md:py-20">
          <div className="grid overflow-hidden rounded-[20px] border border-line bg-white shadow-soft lg:grid-cols-[1.4fr_0.8fr]">
            <div className="p-2 md:p-4">
              <div className="px-6 pt-6"><Eyebrow accent="green">Discuss a requirement</Eyebrow><h2 className="h2">What does your site need?</h2></div>
              <EnquiryForm
                tone="plain"
                kind="Industry requirement"
                chips={{ name: "need", label: "Interested in", options: ["Industry plan", "Manpower", "Outsourcing", "Equipment"] }}
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "company", label: "Company" },
                  { name: "email", label: "Work email", type: "email", required: true },
                  { name: "phone", label: "Phone", type: "tel" },
                  { name: "industry", label: "Industry", type: "select", options: ["Choose your industry", ...industries] },
                  { name: "roles", label: "Roles and headcount", placeholder: "e.g. 6 HSE officers, 4 fire watchers" },
                  { name: "message", label: "Tell us more", type: "textarea", placeholder: "Site location, dates and anything else we should know" },
                ]}
                submit="Send requirement →"
                note="An industry advisor replies within 1 working day.*"
              />
            </div>
            <div className="flex flex-col bg-navy p-8 text-[#e6edf4]">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7fd3a0]">Manpower</p>
              <h3 className="mb-4 font-display text-xl font-bold text-white">Certified HSE people, ready when you need them.</h3>
              <Checks dark items={["Screened and tested staff", "Short or long-term contracts", "Fast replacement if needed"]} />
              <div className="mt-auto flex flex-col gap-2 border-t border-[#1d416f] pt-5 text-[13px]">
                <span className="flex items-center gap-2"><Icon name="phone" size={14} className="text-[#7fd3a0]" />[Phone number]</span>
                <span className="flex items-center gap-2"><Icon name="file" size={14} className="text-[#7fd3a0]" />[solutions@email]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <Eyebrow accent="green">FAQs</Eyebrow>
            <h2 className="h2">Questions about industry solutions</h2>
            <p className="mt-4 text-[14px] text-muted">Need something else? <Link href="/contact" className="font-bold !text-rust">Talk to an advisor →</Link></p>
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
