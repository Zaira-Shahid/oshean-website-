"use client";

import { useState } from "react";
import Icon from "./Icon";

type Status = "idle" | "sending" | "sent" | "error";

const field = "min-h-[46px] rounded-lg border border-line-2 bg-white px-3 text-[15px]";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="partner" className="bg-mist">
      <div className="wrap flex flex-wrap gap-12 py-16 md:py-20">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="eyebrow text-rust">Get in touch</p>
          <h2 className="h2 mb-4">Let’s build a safer workplace together</h2>
          <p className="lead mb-7">Tell us what you need. Our team replies within [X] working hours.</p>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-base text-navy">
            <li className="flex items-center gap-2.5"><Icon name="pin" className="text-rust" />[OFFICE ADDRESS]</li>
            <li className="flex items-center gap-2.5"><Icon name="phone" className="text-rust" />[PHONE] · WhatsApp</li>
            <li className="flex items-center gap-2.5"><Icon name="mail" className="text-rust" />[EMAIL]</li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="grid min-w-0 flex-[1_1_460px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 rounded-[14px] border border-line bg-white p-8">
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-navy">
            Name
            <input name="name" type="text" required autoComplete="name" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-navy">
            Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="col-span-full flex flex-col gap-1.5 text-sm font-semibold text-navy">
            I’m interested in
            <select name="interest" className={field}>
              <option>Training</option>
              <option>A service for my company</option>
              <option>Partnership</option>
            </select>
          </label>
          <label className="col-span-full flex flex-col gap-1.5 text-sm font-semibold text-navy">
            Message
            <textarea name="message" rows={4} required className="resize-y rounded-lg border border-line-2 bg-white px-3 py-2.5 text-[15px]" />
          </label>
          <button type="submit" disabled={status === "sending"} className="btn btn-brand col-span-full border-0 disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          <p role="status" className="col-span-full m-0 text-sm font-medium empty:hidden">
            {status === "sent" && <span className="text-green-dark">Thank you. We have received your enquiry.</span>}
            {status === "error" && <span className="text-red-dark">Something went wrong. Please try again or contact us directly.</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
