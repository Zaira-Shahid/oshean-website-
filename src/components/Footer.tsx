import { footerColumns } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-navy text-[#c5d2de]">
      <div className="wrap pb-8 pt-16">
        <div className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8">
          <div>
            <p className="mb-2.5 font-display text-[22px] font-extrabold text-white">OSHEAN</p>
            <p className="mb-4 text-sm leading-relaxed">Occupational safety, health and environment.</p>
            <a href="/verify" className="inline-flex min-h-11 items-center text-sm font-semibold !text-[#ff8a45]">Verify a certificate →</a>
          </div>
          {footerColumns.map((c) => (
            <div key={c.title} className="flex flex-col gap-2.5 text-sm">
              <p className="m-0 mb-1 font-semibold text-white">{c.title}</p>
              {c.links.map(([label, href]) => (
                <a key={label} href={href} className="!text-[#c5d2de] hover:!text-white">{label}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#23446e] pt-5 text-[13px]">
          <span>© 2026 OSHEAN. All rights reserved.</span>
          <span><a href="/policies" className="!text-[#c5d2de]">Privacy · Terms</a> · Social links when accounts are live</span>
        </div>
      </div>
    </footer>
  );
}
