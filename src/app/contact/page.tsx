import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Contact", description: "Send an enquiry, register for a course or request a consultation." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get a quote or ask a question" lead="Course registration, consultation requests, partnerships and general enquiries." />
      <Contact />
    </>
  );
}
