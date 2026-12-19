import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Careers" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Work with OSHEAN" lead="We source qualified HSE personnel, trainers, auditors and technical specialists. Send us your role and qualifications." />
      <CtaBand title="We are glad to help" label="Send your details" />
    </>
  );
}
