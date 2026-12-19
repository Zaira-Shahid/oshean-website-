import type { Metadata } from "next";
import LearningPathway from "@/components/LearningPathway";
import { Block, CardGrid, CtaBand, PageHero } from "@/components/PageParts";
import { courses } from "@/data/pages";

export const metadata: Metadata = { title: "Training & education", description: "QHSSE awareness, competency, ISO and diploma training, online and in the classroom." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Training & education" title="Courses from awareness to diploma" lead="QHSSE awareness and competency training, ISO learning and customised corporate programmes, delivered in the classroom, online, in-house or virtually." />
      <LearningPathway />
      <Block title="Course catalogue" tint>
        <CardGrid items={courses.map((c) => ({ href: `/training/${c.slug}`, title: c.title, text: c.summary, tag: `${c.level} · ${c.duration}` }))} />
      </Block>
      <CtaBand title="Training for your whole team?" label="Request a corporate programme" />
    </>
  );
}
