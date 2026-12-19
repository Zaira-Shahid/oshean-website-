import type { Metadata } from "next";
import { Block, CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "About", description: "Who OSHEAN is, our vision, mission, guiding principle and core domains." };

const statements = [
  ["Vision", "To build a respected global organisation that advances safer, healthier, more responsible and better-performing workplaces."],
  ["Mission", "Deliver practical training, assessment, assurance-related services, consultancy and workforce solutions aligned with applicable standards and client needs."],
  ["Guiding principle", "People · Business · Environment: protecting people, supporting business and caring for the environment."],
];

const domains = [
  ["Quality", "Management systems and continual improvement"],
  ["Health & safety", "Occupational health, risk prevention and safe work"],
  ["Security", "People, assets, sites and operational security"],
  ["Environment", "Environmental management and protection"],
  ["Sustainability", "Responsible operations and performance"],
  ["Compliance", "Applicable legal, regulatory and client requirements"],
];

function Cards({ items }: { items: string[][] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
      {items.map(([t, d]) => (
        <div key={t} className="card p-6">
          <h3 className="mb-2 font-display text-lg font-bold text-navy">{t}</h3>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{d}</p>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About OSHEAN" title="Safety, quality and skills in one organisation" lead="OSHEAN serves businesses, industries, professionals and communities across Quality, Health, Safety, Security, Environment, Sustainability and Compliance (QHSSE)." />
      <Block>
        <p className="lead mb-8 max-w-3xl">Our purpose is to help organisations improve performance, protect people, manage risk, meet applicable requirements and operate responsibly.</p>
        <Cards items={statements} />
      </Block>
      <Block title="Core domains" tint>
        <Cards items={domains} />
      </Block>
      <Block title="How we hold ourselves to account">
        <p className="lead max-w-3xl">Documented procedures, competent personnel, impartiality where required, client confidentiality, conflict-of-interest controls, insurance and legal compliance, records retention, complaints and appeals handling, and continual improvement.</p>
      </Block>
      <CtaBand title="Work with us" label="Partner with us" />
    </>
  );
}
