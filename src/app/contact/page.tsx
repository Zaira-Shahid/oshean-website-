import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { ContactHero } from "@/components/Heroes";
import Icon, { type IconName } from "@/components/Icon";
import { Eyebrow, SampleNote } from "@/components/Blocks";

export const metadata: Metadata = { title: "Contact", description: "Tell us what you need and we will put you straight through to the right specialist." };

const depIcons: IconName[] = ["helmet", "cap", "verified", "search", "people", "box", "briefcase", "alert", "chat"];
const departments = [
  ["Training & admissions", "[training@email]", "101"], ["Qualifications", "[qualifications@email]", "102"], ["Certificates & verification", "[verify@email]", "103"],
  ["Technical services", "[services@email]", "201"], ["Manpower & outsourcing", "[solutions@email]", "301"], ["Equipment sales", "[sales@email]", "302"],
  ["Careers & HR", "[careers@email]", "401"], ["Quality & complaints", "[quality@email]", "501"], ["Media & partnerships", "[media@email]", "601"],
];

const topics = ["Training & courses", "Qualifications", "Services & quotes", "Manpower & outsourcing", "Equipment supply", "Verify a certificate", "Careers", "Feedback or complaint"];
const offices = [["Karachi", "Head office"], ["Lahore", "Regional office"], ["Islamabad", "Regional office"], ["Online", "International desk"]];

export default function Page() {
  return (
    <>
      <ContactHero />

      <section id="message" className="bg-white">
        <div className="wrap py-14 md:py-20">
          <Eyebrow accent="rust">Send a message</Eyebrow>
          <h2 className="h2">What can we help you with?</h2>
          <p className="lead mb-8 mt-3 max-w-xl">Choose a topic so your message goes straight to the right team.</p>
            <EnquiryForm
              tone="plain"
              kind="Contact"
              chips={{ name: "topic", label: "Topic", options: topics }}
              chipCards
              chipDefault="Services & quotes"
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "company", label: "Company (optional)" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "country", label: "Country", type: "select", options: ["Pakistan", "UAE", "Saudi Arabia", "Other"] },
                { name: "service", label: "Service and site", placeholder: "e.g. Crane inspection, Karachi" },
                { name: "message", label: "Your message", type: "textarea", required: true },
                { name: "reply", label: "How should we reply?", type: "radio", options: ["Email", "Phone call", "WhatsApp"] },
              ]}
              consent="I agree that OSHEAN may use these details to reply to my message, as described in the privacy policy."
              noteLeft={<>Goes to: <b className="text-navy">Technical services team</b></>}
              submit="Send message →"
              aside={
            <aside className="flex flex-col gap-5 border-t border-line bg-[#f7fafd] p-7 lg:border-l lg:border-t-0">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">You’ll reach</p>
                <h3 className="mb-4 font-display text-xl font-bold text-navy">Technical services team</h3>
                {([["Response time", "Quote within 2 working days", "clock"], ["Direct email", "[services@email]", "mail"], ["Phone", "[92 21 0000 0000] · Ext. 201", "phone"]] as [string, string, IconName][]).map(([k, v, ic]) => (
                  <div key={k} className="mb-2 flex items-center gap-3 rounded-lg border border-line bg-white p-3"><span className="flex size-8 flex-none items-center justify-center rounded-lg bg-[#fff3ea] text-brand"><Icon name={ic} size={15} /></span><p className="m-0 text-[11px] text-muted">{k}<b className="block text-[13px] text-navy">{v}</b></p></div>
                ))}
              </div>
              <p className="mb-0 mt-auto text-[11px] text-muted">* Response times are samples and will be confirmed by OSHEAN.</p>
            </aside>
              }
            />
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[0.7fr_2fr]">
          <h2 className="m-0 font-display text-2xl font-bold">What happens after you write</h2>
          <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {[["We receive it", "You get an email with a reference number straight away."], ["A specialist picks it up", "Your message goes to the team for your topic."], ["We reply", "An answer, a call back or a written quote — the way you chose."]].map(([t, d], i) => (
              <li key={t} className="flex gap-3"><span className={`flex size-9 flex-none items-center justify-center rounded-full font-display text-sm font-bold ${i === 2 ? "bg-brand text-white" : "bg-navy-2 text-white"}`}>{i + 1}</span><div><p className="m-0 font-display font-bold">{t}</p><p className="m-0 text-[12px] text-[#c5d2de]">{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="offices" className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <Eyebrow accent="rust">Our offices</Eyebrow>
          <h2 className="h2">Visit us or book a meeting</h2>
          <p className="lead mb-6 mt-3">Please call ahead for meetings. Training centres are open on course days.</p>
          <div className="mb-5 flex flex-wrap gap-3">{offices.map(([c, t], i) => <span key={c} className={`rounded-xl border px-4 py-2.5 ${i === 0 ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy"}`}><b className="block font-display text-sm">{c}</b><span className={`text-[11px] ${i === 0 ? "text-[#9fb3c8]" : "text-muted"}`}>{t}</span></span>)}</div>
          <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6">
              <span className="mb-2 inline-block rounded-full bg-[#fff3ea] px-3 py-1 text-[11px] font-bold text-rust">Head office · Training centre</span>
              <h3 className="mb-3 font-display text-2xl font-bold text-navy">Karachi</h3>
              {([["Address", "[Street address], Karachi, Pakistan", "pin"], ["Phone", "[92 21 0000 0000]", "phone"], ["Email", "[info@email]", "mail"], ["Hours", "Mon–Sat · 9:00 am – 6:00 pm", "clock"]] as [string, string, IconName][]).map(([k, v, ic]) => (
                <div key={k} className="flex items-center gap-3 border-t border-line py-2.5"><span className="flex size-8 flex-none items-center justify-center rounded-lg bg-mist text-navy"><Icon name={ic} size={15} /></span><p className="m-0 text-[10px] text-muted">{k}<b className="block text-[13px] text-navy">{v}</b></p></div>
              ))}
              <div className="mt-4 flex gap-3"><Link href="#message" className="btn btn-navy !min-h-[40px] !text-[13px]">Get directions</Link><Link href="#message" className="btn btn-outline !min-h-[40px] !text-[13px]">Book a meeting</Link></div>
            </div>
            <div className="flex min-h-64 items-center justify-center bg-[#dce6ee] text-[12px] text-[#3d5166]">Map: Karachi office location</div>
          </div>
          <SampleNote>Office cities and details are samples. Real addresses to be added by OSHEAN.</SampleNote>
        </div>
      </section>

      <section id="directory" className="bg-white">
        <div className="wrap py-14 md:py-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div><Eyebrow accent="rust">Department directory</Eyebrow><h2 className="h2">Know who you need? Contact them directly</h2></div>
            <p className="m-0 text-[12px] text-muted">Main line: <b className="text-navy">[+92 21 0000 0000]</b></p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {departments.map(([t, m, ext], i) => (
              <div key={t} className="flex items-center gap-3 rounded-xl border border-line-2 bg-white p-3.5">
                <span className="flex size-8 flex-none items-center justify-center rounded-lg bg-mist text-navy"><Icon name={depIcons[i]} size={16} /></span>
                <p className="m-0 min-w-0 flex-1 text-[13px] font-bold text-navy">{t}<span className="block text-[11px] font-normal text-rust">{m}</span></p>
                <span className="text-[10px] text-muted">Ext. {ext}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="feedback" className="bg-mist">
        <div className="wrap grid gap-5 py-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-line bg-white p-7 shadow-soft">
            <Eyebrow accent="rust">Feedback, complaints &amp; appeals</Eyebrow>
            <h2 className="h2 mb-3">We listen — and we act</h2>
            <p className="mb-5 max-w-lg text-[14px] text-muted">Not happy with a course, a service or an assessment result? Tell us. Learners can appeal any assessment decision.</p>
            <ol className="m-0 mb-5 grid list-none gap-3 p-0 sm:grid-cols-4">
              {[["Acknowledge", "2 working days"], ["Investigate", "by an independent person"], ["Resolve", "within 10 working days"], ["Escalate", "to senior management if needed"]].map(([t, d], i) => (
                <li key={t} className={`rounded-xl border border-line border-t-2 p-3 ${i === 0 ? "border-t-brand" : "border-t-navy"}`}><p className="m-0 font-display text-[14px] font-bold text-navy">{t}</p><p className="m-0 text-[11px] text-muted">{d}</p></li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center gap-3"><Link href="#message" className="btn btn-navy">Give feedback or complain</Link><Link href="#message" className="btn btn-outline">Appeal an assessment result</Link></div>
            <p className="mb-0 mt-4"><Link href="/policies" className="text-[12px] font-bold !text-rust">Read the policy →</Link></p>
          </div>
          <div className="rounded-2xl bg-navy p-6 text-white">
            <h3 className="mb-1 font-display text-xl font-bold">Follow OSHEAN</h3>
            <p className="mb-4 text-[12px] text-[#9fb3c8]">HSE tips, course dates and news.</p>
            <div className="flex flex-col gap-2.5">
              {["LinkedIn", "Facebook", "YouTube", "Instagram"].map((n) => <span key={n} className="flex items-center justify-between rounded-lg border border-[#1d416f] bg-navy-2 px-4 py-3 text-[13px] font-semibold">{n}<Icon name="arrow" size={14} className="text-brand" /></span>)}
            </div>
            <p className="mb-0 mt-4 text-[11px] text-[#9fb3c8]">Links go live when accounts are confirmed.</p>
          </div>
        </div>
      </section>
    </>
  );
}
