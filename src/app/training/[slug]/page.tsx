import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Detail } from "@/components/PageParts";
import { courses } from "@/data/pages";

export function generateStaticParams() {
  return courses.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/training/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = courses.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/training/[slug]">) {
  const { slug } = await params;
  const e = courses.find((x) => x.slug === slug);
  if (!e) notFound();
  return (
    <Detail
      entry={e}
      section="Training"
      sectionHref="/training"
      cta="Enquire about this course"
      facts={[["Level", e.level], ["Duration", e.duration], ["Delivery", "Classroom, online, in-house or virtual"]]}
    />
  );
}
