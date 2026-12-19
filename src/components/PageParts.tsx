import Link from "next/link";
import Icon from "./Icon";
import type { Entry } from "@/data/pages";

export function PageHero({ eyebrow, title, lead, parent }: { eyebrow: string; title: string; lead: string; parent?: string }) {
  return (
    <section className="bg-mist">
      <div className="wrap py-12 md:py-16">
        {parent && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href={parent}>{eyebrow}</Link>
          </nav>
        )}
        <p className="eyebrow text-rust">{eyebrow}</p>
        <h1 className="mb-4 max-w-3xl font-display text-[34px] font-extrabold leading-tight tracking-tight text-navy md:text-[46px]">{title}</h1>
        <p className="lead max-w-2xl">{lead}</p>
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: { href: string; title: string; text: string; tag?: string }[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-5">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className="card flex flex-col gap-2.5 p-6 transition-shadow hover:no-underline hover:shadow-md">
          {i.tag && <span className="self-start rounded-md bg-[#fef3d2] px-2 py-1 text-xs font-semibold text-amber-dark">{i.tag}</span>}
          <h3 className="m-0 font-display text-xl font-bold text-navy">{i.title}</h3>
          <p className="m-0 text-[15px] leading-snug text-muted">{i.text}</p>
          <span className="link-arrow mt-auto pt-1 text-sm">Read more →</span>
        </Link>
      ))}
    </div>
  );
}

export function Block({ title, children, tint = false }: { title?: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section className={tint ? "bg-mist" : "bg-white"}>
      <div className="wrap py-12 md:py-16">
        {title && <h2 className="h2 mb-8">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, label }: { title: string; label: string }) {
  return (
    <section className="bg-navy">
      <div className="wrap flex flex-wrap items-center justify-between gap-5 py-10">
        <h2 className="m-0 font-display text-2xl font-bold text-white">{title}</h2>
        <Link href="/contact" className="btn btn-brand">{label}</Link>
      </div>
    </section>
  );
}

export function Detail({ entry, section, sectionHref, facts, cta }: { entry: Entry; section: string; sectionHref: string; facts?: [string, string][]; cta: string }) {
  return (
    <>
      <PageHero eyebrow={section} title={entry.title} lead={entry.intro} parent={sectionHref} />
      <Block title="What it covers">
        <div className="flex flex-wrap items-start gap-10">
          <ul className="m-0 flex min-w-0 flex-[2_1_420px] list-none flex-col gap-3 p-0">
            {entry.points.map((p) => (
              <li key={p} className="card flex items-start gap-3 p-4 text-base">
                <Icon name="check" size={20} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                {p}
              </li>
            ))}
          </ul>
          <aside className="min-w-0 flex-[1_1_260px] rounded-[14px] bg-mist p-7">
            {facts?.map(([k, v]) => (
              <p key={k} className="mb-3 text-[15px]"><span className="block text-[13px] font-semibold uppercase tracking-wider text-muted">{k}</span>{v}</p>
            ))}
            <p className="mb-5 text-[15px] text-muted">Tell us your location, numbers and deadline, and we will send a proposal.</p>
            <Link href="/contact" className="btn btn-brand w-full">{cta}</Link>
          </aside>
        </div>
        {entry.note && <p className="mb-0 mt-8 max-w-3xl border-l-4 border-amber pl-4 text-sm text-muted">{entry.note}</p>}
      </Block>
    </>
  );
}
