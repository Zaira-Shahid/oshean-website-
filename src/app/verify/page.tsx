import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Verify a certificate" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Verify a certificate" title="Certificate verification" lead="Online verification is being set up. Until then, send us the certificate number and holder name and we will check it for you." />
      <CtaBand title="We are glad to help" label="Request verification" />
    </>
  );
}
