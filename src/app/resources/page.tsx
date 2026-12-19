import type { Metadata } from "next";
import { Block, CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Resources", description: "Articles, guides, brochures, FAQs, events and safety alerts." };

const faqs = [
  ["How do I register for a course?", "Send an enquiry with the course name and the number of people. We confirm dates, delivery mode and fees."],
  ["Can you train at our site?", "Yes. In-house delivery is one of our delivery modes, alongside classroom, online and virtual."],
  ["How does a company request a service?", "Send an enquiry. We review your needs, issue a proposal, agree the terms and then deliver."],
  ["Do you issue accredited certificates?", "Accredited certification is delivered through accredited or recognised certification partners."],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Resources" title="News, guides and events" lead="Articles, guides, downloadable brochures, events and safety alerts will be published here." />
      <Block title="Frequently asked questions">
        <div className="max-w-3xl">
          {faqs.map(([q, a]) => (
            <details key={q} className="card mb-3 p-5">
              <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
              <p className="mb-0 mt-3 text-[15px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Block>
      <CtaBand title="Want a brochure or course outline?" label="Request it" />
    </>
  );
}
