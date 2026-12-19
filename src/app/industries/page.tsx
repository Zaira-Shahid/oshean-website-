import type { Metadata } from "next";
import { Block, CardGrid, CtaBand, PageHero } from "@/components/PageParts";
import { industryPages } from "@/data/pages";

export const metadata: Metadata = { title: "Industries", description: "HSE training, inspection and compliance support by industry." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Built for your industry" lead="Every sector has its own risks. Choose yours to see how we can help." />
      <Block>
        <CardGrid items={industryPages.map((i) => ({ href: `/industries/${i.slug}`, title: i.title, text: i.summary }))} />
      </Block>
      <CtaBand title="Your sector not listed?" label="Talk to us" />
    </>
  );
}
