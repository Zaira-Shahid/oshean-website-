import type { Metadata } from "next";
import { Block, CardGrid, CtaBand, PageHero } from "@/components/PageParts";
import { services } from "@/data/pages";

export const metadata: Metadata = { title: "Services", description: "Testing, inspection, audit, consultancy, manpower, fire safety and environmental services." };

const steps = [
  ["Enquiry", "You send a website form, email or direct enquiry."],
  ["Needs review", "We clarify scope, location, standards, deadlines and required competence."],
  ["Proposal", "We issue a technical and commercial proposal with deliverables, exclusions and terms."],
  ["Agreement", "We confirm the contract, responsibilities, confidentiality and payment milestones."],
  ["Delivery", "Competent people deliver the training, consultancy, inspection or audit."],
  ["Quality check", "We review evidence, reports, learner results and your feedback."],
  ["Close-out", "We submit approved deliverables, records, invoices and recommendations."],
  ["Improvement", "We stay in touch, monitor performance and identify future needs."],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Services" title="Testing, inspection, audit and more" lead="One partner for compliance on site, from fire systems to environmental reports." />
      <Block>
        <CardGrid items={services.map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.summary }))} />
      </Block>
      <Block title="How we work" tint>
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-4 p-0">
          {steps.map(([name, text], i) => (
            <li key={name} className="card p-5">
              <p className="mb-1 font-display text-[22px] font-extrabold text-rust">{i + 1}</p>
              <p className="mb-1.5 font-semibold text-navy">{name}</p>
              <p className="m-0 text-sm leading-snug text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Block>
      <CtaBand title="Need a service for your company?" label="Get a quote" />
    </>
  );
}
