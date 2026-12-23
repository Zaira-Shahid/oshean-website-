"use client";

import { Children, isValidElement, useState } from "react";

/** Tabs that filter their children. Each child carries a `data-cat` attribute naming its category. */
export default function FilterTabs({
  cats, children, allLabel = "All", min = 280, dots, list = false, noAll = false, allLimit, headerAction,
}: {
  cats: string[]; children: React.ReactNode; allLabel?: string; min?: number; dots?: Record<string, string>; list?: boolean; noAll?: boolean; allLimit?: number; headerAction?: React.ReactNode;
}) {
  const [active, setActive] = useState(noAll ? cats[0] : allLabel);
  const all = Children.toArray(children);
  const shown = active === allLabel ? (allLimit ? all.slice(0, allLimit) : all) : all.filter((c) => isValidElement<{ "data-cat"?: string }>(c) && c.props["data-cat"] === active);
  const tabs = (
    <div role="tablist" aria-label="Filter" className={`flex flex-wrap gap-2 ${list ? "" : "mb-6"}`}>
      {(noAll ? cats : [allLabel, ...cats]).map((c) => (
        <button
          key={c}
          role="tab"
          type="button"
          aria-selected={active === c}
          onClick={() => setActive(c)}
          className={`inline-flex items-center gap-2 rounded-full border font-semibold ${list ? "min-h-8 px-3.5 text-[12px]" : "min-h-10 px-4 text-[13px]"} ${active === c ? (list ? "border-amber bg-amber text-navy" : "border-navy bg-navy text-white") : "border-line-2 bg-white text-navy hover:border-navy"}`}
        >
          {!list && <span className="size-2 rounded-full" style={{ background: c === allLabel ? "#f2b705" : dots?.[c] ?? "#1f6fb2" }} />}
          {c}
        </button>
      ))}
    </div>
  );
  return (
    <div>
      {list ? (
        <div className="overflow-hidden rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f1e4b8] bg-[#fffaeb] px-4 py-3">{tabs}{headerAction}</div>
          {shown}
        </div>
      ) : (
        <>
          {tabs}
          <div className="grid gap-5" style={{ gridTemplateColumns: `repeat(auto-fill,minmax(min(100%,${min}px),1fr))` }}>{shown}</div>
        </>
      )}
      {shown.length === 0 && <p className="text-muted">Nothing here yet.</p>}
    </div>
  );
}
