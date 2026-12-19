import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Login" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Login" title="Client and learner accounts" lead="Online accounts for clients and learners are coming in a later phase. For records or reports, please contact us." />
      <CtaBand title="We are glad to help" label="Contact us" />
    </>
  );
}
