import type { Metadata } from "next";
import { Suspense } from "react";
import { Block, CardGrid, PageHero } from "@/components/PageParts";
import { courses, industryPages, services, type Entry } from "@/data/pages";

export const metadata: Metadata = { title: "Search" };

const groups: [string, string, Entry[]][] = [
  ["Course", "/training", courses],
  ["Service", "/services", services],
  ["Industry", "/industries", industryPages],
];

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const { q } = await searchParams;
  const term = String(q ?? "").trim().toLowerCase();
  const items = groups.flatMap(([tag, base, list]) =>
    list
      .filter((e) => !term || [e.title, e.summary, e.intro, ...e.points].join(" ").toLowerCase().includes(term))
      .map((e) => ({ href: `${base}/${e.slug}`, title: e.title, text: e.summary, tag })),
  );
  return (
    <>
      <p className="mb-6 text-muted">{items.length} result(s){term ? ` for “${term}”` : ""}</p>
      <CardGrid items={items} />
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/search">) {
  return (
    <>
      <PageHero eyebrow="Search" title="Find a course or service" lead="Search by course, service, industry or standard." />
      <Block>
        <form action="/search" role="search" className="mb-6 flex max-w-xl gap-3">
          <input name="q" type="search" aria-label="Search" placeholder="e.g. ISO 45001" className="min-h-12 min-w-0 flex-1 rounded-lg border border-line-2 px-4 focus:border-navy focus:ring-4 focus:ring-navy/15" />
          <button type="submit" className="btn btn-brand border-0">Search</button>
        </form>
        <Suspense fallback={<p className="text-muted">Searching…</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </Block>
    </>
  );
}
