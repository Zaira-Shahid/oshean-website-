import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Detail } from "@/components/PageParts";
import { industryPages } from "@/data/pages";

export function generateStaticParams() {
  return industryPages.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = industryPages.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const e = industryPages.find((x) => x.slug === slug);
  if (!e) notFound();
  return (
    <Detail
      entry={e}
      section="Industries"
      sectionHref="/industries"
      cta="Talk to an industry expert"
    />
  );
}
