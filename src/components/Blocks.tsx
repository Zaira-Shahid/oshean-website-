import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import Photo from "./Photo";

export type Cta = { label: string; href: string; variant?: "brand" | "outline" | "navy" | "amber" };

export function Btn({ cta, onDark = false, arrow = false }: { cta: Cta; onDark?: boolean; arrow?: boolean }) {
  const v = cta.variant ?? "brand";
  const cls = v === "brand" ? "btn-brand" : v === "navy" ? "btn-navy" : v === "amber" ? "btn-amber" : onDark ? "btn-ghost" : "btn-outline";
  return (
    <Link href={cta.href} className={`btn ${cls}`}>
      {cta.label}
      {arrow && <Icon name="arrow" size={16} />}
    </Link>
  );
}

export type Accent = "blue" | "green" | "amber" | "rust" | "sky" | "red" | "slate";
const accentText: Record<Accent, string> = { blue: "text-blue-dark", green: "text-green-dark", amber: "text-amber-dark", rust: "text-rust", sky: "text-[#0e5e86]", red: "text-red-dark", slate: "text-[#44546a]" };
const accentBar: Record<Accent, string> = { blue: "bg-blue", green: "bg-green", amber: "bg-amber", rust: "bg-brand", sky: "bg-sky-brand", red: "bg-red", slate: "bg-[#5b6b7a]" };
const accentIcon: Record<Accent, string> = { blue: "bg-blue text-white", green: "bg-green text-white", amber: "bg-amber text-navy", rust: "bg-brand text-navy", sky: "bg-sky-brand text-white", red: "bg-red text-white", slate: "bg-[#5b6b7a] text-white" };

/** Small label with a leading dash, as used above section titles. */
export function Eyebrow({ children, accent = "blue", onDark = false }: { children: React.ReactNode; accent?: Accent; onDark?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.1em] ${onDark ? "text-[#7fd3a0]" : accentText[accent]}`}>
      <span className={`h-0.5 w-6 rounded ${onDark ? "bg-[#7fd3a0]" : accentBar[accent]}`} />
      {children}
    </p>
  );
}

/** Sticky anchor bar. `pills` gives the rounded-chip style used on the About page. */
export function OnThisPage({ items, pills = false, rule }: { items: [string, string][]; pills?: boolean; rule?: "rule4" | "rule5" }) {
  return (
    <div className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      {rule && <div className={rule} />}
      <nav aria-label="On this page" className={`wrap flex items-center gap-1 overflow-x-auto py-2 text-sm ${pills ? "gap-2" : ""}`}>
        <span className="mr-2 flex-none text-[11px] font-bold uppercase tracking-[0.1em] text-muted">On this page</span>
        {items.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={`flex-none font-medium !text-navy hover:no-underline ${pills ? "rounded-full border border-line-2 bg-white px-3.5 py-1.5 text-[13px] hover:border-navy" : "rounded-md px-3 py-2 hover:bg-mist"}`}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

type Tone = "white" | "mist" | "navy" | "cream" | "sky" | "sage" | "peach";
const toneBg: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-[#f3f6fa]",
  navy: "bg-navy dots text-white",
  cream: "bg-[#fffaeb]",
  sky: "bg-[#eef7fd]",
  sage: "bg-[#eef7f1]",
  peach: "bg-[#fff3ea]",
};

export function Section({
  id, eyebrow, title, lead, tone = "white", accent = "blue", icon, action, children,
}: {
  id?: string; eyebrow?: string; title: string; lead?: string; tone?: Tone; accent?: Accent; icon?: IconName;
  action?: React.ReactNode; children?: React.ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <section id={id} className={toneBg[tone]}>
      <div className="wrap py-12 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 max-w-3xl flex-[1_1_100%] gap-5 sm:flex-[1_1_0%]">
            {icon && (
              <span className={`mt-1 hidden size-14 flex-none items-center justify-center rounded-xl sm:flex ${dark ? (accent === "blue" ? "bg-navy-2 text-[#8ec1ea]" : "bg-navy-2 text-[#7fd3a0]") : accentIcon[accent]}`}>
                <Icon name={icon} size={26} />
              </span>
            )}
            <div className="min-w-0">
              {eyebrow && (icon ? <p className={`mb-1 text-[12px] font-bold uppercase tracking-[0.1em] ${dark ? (accent === "blue" ? "text-[#8ec1ea]" : "text-[#7fd3a0]") : accentText[accent]}`}>{eyebrow}</p> : <Eyebrow accent={accent} onDark={dark}>{eyebrow}</Eyebrow>)}
              <h2 className={`h2 ${dark ? "!text-white" : ""}`}>{title}</h2>
              {lead && <p className={`lead mt-3 max-w-2xl ${dark ? "!text-[#c5d2de]" : ""}`}>{lead}</p>}
            </div>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Grid({ min = 260, children }: { min?: number; children: React.ReactNode }) {
  return <div className="grid gap-5" style={{ gridTemplateColumns: `repeat(auto-fill,minmax(min(100%,${min}px),1fr))` }}>{children}</div>;
}

/** White card with a small tinted icon square, as used in the Services grids. */
export function Feature({ title, text, icon = "check", href }: { title: string; text: string; icon?: IconName; href?: string }) {
  const body = (
    <>
      <span className="mb-3 flex size-10 items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={icon} size={20} /></span>
      <h4 className="mb-1 font-display text-[16px] font-bold text-navy">{title}</h4>
      <p className="m-0 text-[14px] leading-snug text-muted">{text}</p>
    </>
  );
  const cls = "rounded-xl border border-[#dbe6f0] bg-white p-5 shadow-soft";
  return href ? <Link href={href} className={`${cls} block hover:no-underline`}>{body}</Link> : <div className={cls}>{body}</div>;
}

/** Row item with icon, title, text and a trailing arrow. */
export function RowItem({ title, text, icon }: { title: string; text: string; icon: IconName }) {
  return (
    <li className="flex items-center gap-3 border-b border-line py-3 last:border-0">
      <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-[#e8f4fb] text-blue-dark"><Icon name={icon} size={18} /></span>
      <div className="min-w-0 flex-1"><p className="m-0 font-display text-[15px] font-bold text-navy">{title}</p><p className="m-0 text-[13px] text-muted">{text}</p></div>
      <Icon name="arrow" size={16} className="flex-none text-[#9fb3c8]" />
    </li>
  );
}

/** White bar of labelled facts, used under each service. */
export function FactsStrip({ items }: { items: [string, string][] }) {
  return (
    <dl className="m-0 mt-6 grid overflow-hidden rounded-xl border border-[#dbe6f0] bg-white shadow-soft sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k} className="border-b border-line p-4 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0">
          <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{k}</dt>
          <dd className="m-0 mt-1 text-[14px] font-semibold text-navy">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function InfoCard({ title, text, icon, href, cta, tag, dark = false }: { title: string; text?: string; icon?: IconName; href?: string; cta?: string; tag?: string; dark?: boolean }) {
  const body = (
    <>
      {icon && <span className={`flex size-11 items-center justify-center rounded-lg ${dark ? "bg-[#0e2a4d] text-[#7fd3a0]" : "bg-[#e8f4fb] text-blue-dark"}`}><Icon name={icon} size={22} /></span>}
      {tag && <span className="flex items-center gap-1.5 self-end text-[11px] font-semibold text-[#7fd3a0]"><span className="size-1.5 rounded-full bg-[#7fd3a0]" />{tag}</span>}
      <h3 className={`m-0 font-display text-lg font-bold ${dark ? "text-white" : "text-navy"}`}>{title}</h3>
      {text && <p className={`m-0 text-[14px] leading-snug ${dark ? "text-[#c5d2de]" : "text-muted"}`}>{text}</p>}
      {cta && <span className="link-arrow mt-auto pt-1 text-sm">{cta}</span>}
    </>
  );
  const cls = `flex flex-col gap-2.5 p-5 ${dark ? "rounded-xl border border-[#1d416f] bg-navy-2" : "rounded-xl border border-[#dbe6f0] bg-white shadow-soft"}`;
  return href ? <Link href={href} className={`${cls} transition-shadow hover:no-underline hover:shadow-md`}>{body}</Link> : <div className={cls}>{body}</div>;
}

export function Steps({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  return (
    <ol className="m-0 grid list-none gap-4 p-0" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))" }}>
      {items.map(([t, d], i) => (
        <li key={t} className={`p-5 ${dark ? "rounded-xl border border-[#1d416f] bg-navy-2" : "rounded-xl border border-[#dbe6f0] bg-white shadow-soft"}`}>
          <p className="mb-3 flex size-9 items-center justify-center rounded-full bg-brand font-display text-base font-extrabold text-navy">{i + 1}</p>
          <p className={`mb-1 font-display font-bold ${dark ? "text-white" : "text-navy"}`}>{t}</p>
          <p className={`m-0 text-sm leading-snug ${dark ? "text-[#c5d2de]" : "text-muted"}`}>{d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Numbered green-circle list used for the "How we vet" style checklists. */
export function NumberList({ items }: { items: string[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {items.map((t, i) => (
        <li key={t} className="flex items-center gap-3 border-b border-[#1d416f] py-3 text-[15px] last:border-0">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-green text-xs font-bold text-white">{i + 1}</span>
          {t}
        </li>
      ))}
    </ol>
  );
}

export function Checks({ items, dark = false, tone = "green" }: { items: string[]; dark?: boolean; tone?: "green" | "blue" | "red" }) {
  const c = { green: "text-green", blue: "text-blue", red: "text-red" }[tone];
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((i) => (
        <li key={i} className={`flex items-start gap-2.5 text-[14px] ${dark ? "text-[#e6edf4]" : "text-ink"}`}>
          <Icon name="check" size={16} strokeWidth={2.5} className={`mt-0.5 flex-none ${c}`} />
          {i}
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="max-w-3xl">
      {items.map(([q, a]) => (
        <details key={q} className="mb-3 rounded-xl border border-[#dbe6f0] bg-white p-5 shadow-soft">
          <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
          <p className="mb-0 mt-3 text-[15px] leading-relaxed text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaStrip({ title, ctas, tone = "navy" }: { title: string; ctas: Cta[]; tone?: "navy" | "amber" | "blue" | "white" }) {
  const bg = { navy: "bg-navy text-white", amber: "bg-amber text-navy", blue: "bg-blue text-white", white: "bg-white text-navy" }[tone];
  return (
    <section className={bg}>
      <div className="wrap flex flex-wrap items-center justify-between gap-5 py-10">
        <h2 className="m-0 max-w-2xl font-display text-2xl font-bold">{title}</h2>
        <div className="flex flex-wrap gap-3">{ctas.map((c) => <Btn key={c.label} cta={c} onDark={tone !== "amber" && tone !== "white"} />)}</div>
      </div>
    </section>
  );
}

export function Placeholder({ note, className = "h-48" }: { note: string; className?: string }) {
  return <Photo alt={note} brief={note} className={`rounded-xl ${className}`} />;
}

export function SampleNote({ children }: { children: React.ReactNode }) {
  return <p className="mb-0 mt-6 text-[13px] text-muted">{children}</p>;
}

/** Verify-a-certificate box: sends the number to the verify page. */
export function VerifyBox() {
  return (
    <form action="/verify" className="rounded-2xl bg-navy p-7 text-white shadow-soft">
      <h3 className="mb-2 font-display text-xl font-bold">Verify a certificate</h3>
      <p className="mb-4 text-sm text-[#c5d2de]">Employers and learners can check any OSHEAN certificate in seconds.</p>
      <label className="mb-3 flex flex-col gap-1.5 text-sm font-semibold">
        Certificate number
        <input name="n" placeholder="OSH-2027-000123" className="min-h-[46px] rounded-lg border border-line-2 bg-white px-3 text-[15px] text-ink" />
      </label>
      <button type="submit" className="btn btn-brand w-full">Check certificate</button>
      <p className="mb-0 mt-3 text-xs text-[#9fb3c8]">Or scan the QR code printed on the certificate.</p>
    </form>
  );
}
