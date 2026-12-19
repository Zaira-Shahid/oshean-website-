import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Detail } from "@/components/PageParts";
import { services } from "@/data/pages";

export function generateStaticParams() {
  return services.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = services.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const e = services.find((x) => x.slug === slug);
  if (!e) notFound();
  return (
    <Detail
      entry={e}
      section="Services"
      sectionHref="/services"
      cta="Get a quote"
    />
  );
}
