import type { Metadata } from "next";
import { Block, CardGrid, CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Certification", description: "Personnel qualification and management-system certification pathways through accredited partners." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Certification" title="Certification and qualification pathways" lead="We facilitate personnel qualifications and management-system certification through competent, approved or accredited awarding and certification partners." />
      <Block>
        <CardGrid
          items={[
            { href: "/training", title: "Personnel qualifications", text: "Courses that lead to recognised personnel qualifications through awarding partners." },
            { href: "/services/consulting", title: "Management-system certification", text: "Gap assessment and implementation support to prepare for ISO 9001, 14001 or 45001 certification." },
            { href: "/verify", title: "Certificate verification", text: "Check the details of a certificate by its number." },
          ]}
        />
        <p className="mb-0 mt-8 max-w-3xl border-l-4 border-amber pl-4 text-sm text-muted">Any accredited or independent third-party certification is delivered through the appropriate impartial, legally compliant and accredited structure or a recognised certification partner. Training approval and certification-body accreditation are separate matters.</p>
      </Block>
      <CtaBand title="Not sure which pathway fits?" label="Ask us" />
    </>
  );
}
