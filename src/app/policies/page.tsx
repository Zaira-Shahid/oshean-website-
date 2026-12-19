import type { Metadata } from "next";
import { Block, PageHero } from "@/components/PageParts";

export const metadata: Metadata = { title: "Policies" };

const controls = ["Documented procedures", "Competent personnel", "Impartiality where required", "Client confidentiality", "Conflict-of-interest controls", "Insurance and legal compliance", "Records retention", "Complaints and appeals handling", "Continual improvement"];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Operating controls" lead="The controls our work runs under. Full policy documents are available on request." />
      <Block>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-3 p-0">
          {controls.map((c) => (
            <li key={c} className="card p-4">{c}</li>
          ))}
        </ul>
      </Block>
    </>
  );
}
