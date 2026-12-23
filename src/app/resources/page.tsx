import type { Metadata } from "next";
import Link from "next/link";
import FilterTabs from "@/components/FilterTabs";
import Icon from "@/components/Icon";
import { FaqTopics, type FaqGroup, NewsBoard, SubscribeForm } from "@/components/ResourcesParts";
import { ResourcesHero } from "@/components/Heroes";
import { Checks, Eyebrow, OnThisPage, SampleNote, Section } from "@/components/Blocks";

export const metadata: Metadata = { title: "Resources", description: "News and HSE alerts, webinars and events, job placement, free downloads and FAQs." };

const news = [
  { cat: "Law updates", date: "12 Dec 2026", title: "New workplace safety rules: what employers need to do now", extra: "5 min read" },
  { cat: "Industry insights", date: "05 Dec 2026", title: "Five lessons from confined space incidents this year" },
  { cat: "Company news", date: "28 Nov 2026", title: "OSHEAN opens a new training centre in [City]" },
  { cat: "HSE alerts", date: "25 Nov 2026", title: "Safety alert: counterfeit fire extinguishers on the market" },
];

const events = [
  ["14", "JAN", "Webinar · Online", "Risk assessment that actually reduces risk", "3:00–4:00 pm PKT", "120 seats left"],
  ["22", "JAN", "Seminar · Lahore", "Fire safety in textile and garment factories", "10:00 am–1:00 pm", "18 seats left"],
  ["05", "FEB", "Open day · Karachi", "Meet our trainers and tour the training centre", "11:00 am–4:00 pm", "Free entry"],
  ["19", "FEB", "Webinar · Online", "ISO 14001 for beginners", "4:00–5:00 pm PKT", "200 seats left"],
];

const jobs = [
  { cat: "Health & safety", title: "HSE Officer", meta: "[Employer] · Construction · 2 days ago", where: "Karachi", type: "Full-time" },
  { cat: "Fire safety", title: "Fire Safety Supervisor", meta: "[Employer] · Textile · 3 days ago", where: "Faisalabad", type: "Full-time" },
  { cat: "Environment", title: "Environmental Officer", meta: "[Employer] · Manufacturing · 5 days ago", where: "Lahore", type: "Full-time" },
  { cat: "Health & safety", title: "HSE Manager", meta: "[Employer] · Oil & gas · 1 week ago", where: "Dubai, UAE", type: "Contract" },
  { cat: "Fire safety", title: "Fire Watcher — shutdown", meta: "[Employer] · Power · 1 week ago", where: "Multan", type: "6-week contract" },
];

const downloads = [
  { cat: "Brochures", title: "OSHEAN company profile", meta: "PDF · 4.2 MB · Updated Dec 2026" },
  { cat: "Brochures", title: "Training calendar 2027", meta: "PDF · 1.1 MB · Updated Dec 2026" },
  { cat: "Brochures", title: "Qualifications prospectus", meta: "PDF · 3.6 MB · Updated Nov 2026" },
  { cat: "Course outlines", title: "Fire warden course outline", meta: "PDF · 420 KB · Updated Oct 2026" },
  { cat: "Forms & templates", title: "Risk assessment template", meta: "XLSX · 85 KB · Updated Nov 2026", locked: true },
  { cat: "Forms & templates", title: "Permit to work form", meta: "DOCX · 60 KB · Updated Oct 2026", locked: true },
  { cat: "Guides", title: "Toolbox talk checklist", meta: "PDF · 310 KB · Updated Sep 2026" },
  { cat: "Guides", title: "Heat stress at work guide", meta: "PDF · 1.4 MB · Updated Jun 2026" },
  { cat: "Reports", title: "Annual report 2025", meta: "PDF · 6.8 MB · Updated Mar 2026" },
];

const faqGroups: FaqGroup[] = [
  { name: "General", items: [
    ["Where are you based?", "OSHEAN is registered with SECP in Pakistan. Training centres and offices are listed on the Contact page."],
    ["Do you work outside Pakistan?", "Yes. Many courses are online, and our teams support projects in the region."],
    ["How do I contact the right team?", "Use the Contact page and pick a topic. Your message goes straight to that team."],
  ] },
  { name: "Training", items: [["How do I book a course?", "Book a seat from the training calendar or send an enquiry for a group booking."], ["Can you train our team at our site?", "Yes. In-house training is planned around your sites, shifts and risks."], ["Are courses offered in Urdu?", "Delivery language is confirmed per course and session."]] },
  { name: "Qualifications", items: [["Can I study from outside Pakistan?", "Yes. Many programmes are online and international learners can pay in USD."], ["Which level should I start at?", "New starters begin with an Award. Book free advice and we will place you."], ["Is the Masters recognised?", "Recognition status will be confirmed before launch."]] },
  { name: "Certificates", items: [["How do I verify a certificate?", "Enter the certificate number on the Verify page or scan the QR code on the certificate."], ["What will my certificate show?", "A unique number, your result and a QR code."], ["I lost my certificate", "Contact our verification team with your name and course."]] },
  { name: "Services", items: [["How do I request a quote?", "Use the quote form on the Services page. We reply with scope and price within 2 working days."], ["Do you work outside big cities?", "Yes. Tell us the site location in your request."], ["Do you issue ISO certificates?", "No. Certification is carried out through an accredited certification body."]] },
  { name: "Payments", items: [["Can my employer pay?", "Yes. We invoice companies directly."], ["Can I pay in instalments?", "Instalments are available for qualifications."], ["Which payment methods are accepted?", "Bank transfer or card. International learners can pay in USD."]] },
];

export default function Page() {
  return (
    <>
      <ResourcesHero />
      <OnThisPage items={[["News", "news"], ["Events", "events"], ["Jobs", "jobs"], ["Downloads", "downloads"], ["FAQs", "faqs"], ["Subscribe", "subscribe"]]} />

      <Section id="news" eyebrow="Latest news & updates" title="News, alerts and HSE law updates" lead="Short, practical updates from our experts. Pick a topic to filter." action={<Link href="/resources#news" className="link-arrow">All articles →</Link>}>
        <NewsBoard items={news}>
          <SubscribeForm kind="HSE alerts subscription" title="Get HSE alerts by email" note="One short email a month. No spam." />
        </NewsBoard>
        <SampleNote>Headlines are samples for layout. Real articles will be written by the OSHEAN team.</SampleNote>
      </Section>

      <section id="events" className="relative overflow-hidden bg-navy text-white">
        <div className="arcs absolute inset-0" />
        <div className="wrap relative py-12 md:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl"><Eyebrow accent="sky" onDark>Webinars & events</Eyebrow><h2 className="h2 !text-white">Webinars, seminars and open days</h2><p className="lead mt-3 !text-[#c5d2de]">Learn from practitioners, live or on demand. Free for registered learners and clients.</p></div>
            <Link href="/contact#message" className="btn btn-ghost"><Icon name="calendar" size={16} /> See all events</Link>
          </div>
          <div className="mb-6 inline-flex rounded-xl bg-navy-2 p-1 text-sm font-semibold"><span className="rounded-lg bg-white px-4 py-2 text-navy">Upcoming events</span><span className="px-4 py-2 text-[#c5d2de]">Past recordings</span></div>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
            {events.map(([d, m, kind, t, time, seats]) => {
              const [k, loc] = kind.split(" · ");
              return (
                <li key={t} className="flex gap-4 rounded-2xl bg-white p-4 text-ink">
                  <span className="flex w-16 flex-none flex-col items-center justify-center rounded-xl border-t-4 border-sky-brand bg-[#eef7fd] py-3 text-navy"><b className="font-display text-2xl leading-none">{d}</b><span className="text-[10px] font-semibold tracking-wider text-muted">{m}</span></span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="m-0 flex items-center gap-2 text-xs"><span className="rounded-full bg-navy px-2.5 py-0.5 font-semibold text-white">{k}</span><span className="flex items-center gap-1 text-muted"><Icon name="pin" size={12} />{loc}</span></p>
                    <h3 className="m-0 font-display text-[16px] font-bold leading-snug text-navy">{t}</h3>
                    <p className="m-0 flex items-center gap-1 text-[12px] text-muted"><Icon name="clock" size={12} />{time}</p>
                    <div className="mt-auto flex items-center justify-between pt-2"><span className="text-xs font-semibold text-green-dark">{seats}</span><Link href="/contact#message" className="btn btn-brand !min-h-[36px] !px-4 !text-[13px]">Register</Link></div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mb-0 mt-5 text-[13px] text-[#9fb3c8]">Event dates and topics are samples for layout.</p>
        </div>
      </section>

      <Section id="jobs" tone="sage" accent="green" eyebrow="Job placement" title="HSE jobs in Pakistan and abroad" lead="Openings from our employer network. OSHEAN-certified learners are shared with employers first.">
        <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <FilterTabs cats={["Health & safety", "Fire safety", "Environment", "Training"]} allLabel="All roles" min={900}>
              {jobs.map((j) => (
                <div data-cat={j.cat} key={j.title} className="flex flex-wrap items-center gap-4 border-b border-[#cfe3d8] bg-white p-4 first:rounded-t-xl last:rounded-b-xl last:border-0">
                  <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-green-soft text-green-dark"><Icon name="briefcase" size={18} /></span>
                  <div className="min-w-0 flex-[2_1_200px]"><h3 className="m-0 font-display text-[16px] font-bold text-navy">{j.title}</h3><p className="m-0 text-[12px] text-muted">{j.meta}</p></div>
                  <p className="m-0 flex-[1_1_130px] text-[12px] text-muted"><span className="flex items-center gap-1"><Icon name="pin" size={12} />{j.where}</span><span className="flex items-center gap-1"><Icon name="clock" size={12} />{j.type}</span></p>
                  <Link href="/careers" className="btn btn-outline !min-h-[36px] !px-4 !text-[13px]">Apply</Link>
                </div>
              ))}
            </FilterTabs>
            <SampleNote>Jobs shown are samples. Employer names appear only with their consent.</SampleNote>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-navy p-6 text-white"><h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold"><span className="flex size-8 items-center justify-center rounded-lg bg-green"><Icon name="arrowup" size={16} /></span>For job seekers</h3><Checks dark items={["Upload your CV once", "Get matched to new roles", "Certified learners get priority"]} /><Link href="/careers" className="btn btn-brand mt-5 w-full">Upload your CV</Link></div>
            <div className="rounded-2xl border border-[#cfe3d8] bg-white p-6"><h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-navy"><span className="flex size-8 items-center justify-center rounded-lg bg-green-soft text-green-dark"><Icon name="people" size={16} /></span>For employers</h3><Checks items={["Post a role for free", "Hire screened, certified staff", "Or use our manpower supply"]} /><Link href="/contact#message" className="btn btn-navy mt-5 w-full">Post a job</Link></div>
          </div>
        </div>
      </Section>

      <Section id="downloads" accent="rust" eyebrow="Downloads" title="Brochures, templates and guides" lead="Free files to help you plan training and manage HSE. Templates need a free account.">
        <FilterTabs cats={["Brochures", "Course outlines", "Forms & templates", "Guides", "Reports"]} allLabel="All files" min={300}>
          {downloads.map((d) => {
            const ext = d.meta.split(" · ")[0];
            const badge = ext === "XLSX" ? "bg-green text-white" : ext === "DOCX" ? "bg-blue text-white" : "bg-red text-white";
            return (
              <div data-cat={d.cat} key={d.title} className="flex gap-4 rounded-xl border border-[#dbe6f0] bg-white p-4 shadow-soft">
                <span className="flex h-14 w-12 flex-none items-end justify-center rounded-md bg-[#eef1f6] pb-1.5"><span className={`rounded px-1.5 text-[9px] font-bold ${badge}`}>{ext}</span></span>
                <div className="min-w-0"><h3 className="m-0 font-display text-[15px] font-bold text-navy">{d.title}</h3><p className="mb-1 mt-0.5 text-[11px] text-muted">{d.cat} · {d.meta.split(" · ").slice(1).join(" · ")}</p><Link href={d.locked ? "/login" : "/contact#message"} className="inline-flex items-center gap-1 text-[13px] font-semibold"><Icon name="download" size={13} />{d.locked ? "Sign in to download" : "Download"}</Link></div>
              </div>
            );
          })}
        </FilterTabs>
        <SampleNote>Files will be linked here once supplied by OSHEAN.</SampleNote>
      </Section>

      <Section id="faqs" tone="mist" accent="sky" eyebrow="FAQs" title="Answers to common questions" lead="Choose a topic. Still stuck? Our team replies within one working day.">
        <FaqTopics groups={faqGroups} />
      </Section>

      <section id="subscribe" className="bg-navy text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <div><h2 className="m-0 font-display text-3xl font-extrabold">Never miss an HSE update</h2><p className="m-0 mt-1 text-[#c5d2de]">News, events and new jobs — one email a month.</p></div>
          <div className="min-w-0 flex-[0_1_480px]"><SubscribeForm kind="Newsletter" /></div>
        </div>
      </section>
    </>
  );
}
