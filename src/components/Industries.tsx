"use client";

import { useState } from "react";
import { industries } from "@/data/content";
import Icon from "./Icon";
import Photo from "./Photo";

export default function Industries() {
  const [active, setActive] = useState(0);
  const sel = industries[active];
  return (
    <section id="industries" className="bg-mist">
      <div className="wrap py-16 md:py-20">
        <p className="eyebrow text-[#3d4a55]">Industries</p>
        <h2 className="h2 mb-8">Built for your industry</h2>
        <div className="flex flex-wrap gap-6">
          <div role="tablist" aria-label="Industries" className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5">
            {industries.map((ind, i) => {
              const on = i === active;
              return (
                <button
                  key={ind.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`min-h-[46px] cursor-pointer rounded-[10px] border px-4 text-left text-[15px] transition-colors ${on ? "border-navy bg-navy font-semibold text-white" : "border-line bg-white font-medium text-navy hover:border-line-2"}`}
                >
                  {ind.name}
                </button>
              );
            })}
          </div>
          <div role="tabpanel" className="card flex min-w-0 flex-[3_1_520px] flex-wrap gap-7 p-7">
            <Photo alt={`${sel.name} industry`} brief="Real photo from this industry" className="min-w-0 flex-[1_1_280px] rounded-xl [aspect-ratio:4/3]" />
            <div className="min-w-0 flex-[1_1_260px]">
              <h3 className="mb-4 font-display text-[26px] font-bold text-navy">{sel.name}</h3>
              <ul className="mb-6 flex list-none flex-col gap-3 p-0">
                {sel.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-base text-ink">
                    <Icon name="check" size={20} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                    {it}
                  </li>
                ))}
              </ul>
              <a href="/contact" className="btn btn-navy">Talk to an industry expert</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
