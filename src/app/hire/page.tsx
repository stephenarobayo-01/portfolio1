"use client";

import { useState } from "react";

const services = ["Brand Identity / Logo", "Social Media Design", "Print (Flyers, Posters)", "Publication / Layout", "UI / Pitch Deck", "Other"];
const budgets = ["Under ₦50,000", "₦50,000 – ₦150,000", "₦150,000 – ₦500,000", "₦500,000+", "Not sure yet"];

export default function HirePage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: services[0], budget: budgets[0], message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="max-w-xl mx-auto px-4 py-28 text-center anim-fade-up">
        <span className="text-6xl">🎉</span>
        <h1 className="text-3xl font-black text-navy mt-4">Brief received!</h1>
        <p className="text-slate-600 mt-3">
          Your details are saved and Stephen will get back to you within 24 hours. For anything
          urgent, call <a className="text-accent font-bold" href="tel:07066129764">0706 612 9764</a> or
          email <a className="text-accent font-bold" href="mailto:stephenarobayo01@gmail.com">stephenarobayo01@gmail.com</a>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="anim-fade-up text-accent font-bold tracking-widest text-sm uppercase">Hire Me</p>
          <h1 className="anim-fade-up-1 text-4xl md:text-5xl font-black text-white mt-2">Let&apos;s create something bold</h1>
          <p className="anim-fade-up-2 text-slate-300 mt-4">
            Tell me about your project — your contact is automatically saved and I follow up personally.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-12">
        <form onSubmit={submit} className="bg-white rounded-3xl shadow-xl p-8 space-y-5 anim-fade-up">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-semibold text-navy">Your name *</label>
              <input required value={form.name} onChange={(e) => set("name", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="text-sm font-semibold text-navy">Email *</label>
              <input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="jane@company.com" />
            </div>
            <div>
              <label className="text-sm font-semibold text-navy">Phone / WhatsApp</label>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="0801 234 5678" />
            </div>
            <div>
              <label className="text-sm font-semibold text-navy">Company / Brand</label>
              <input value={form.company} onChange={(e) => set("company", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="Acme Ltd" />
            </div>
            <div>
              <label className="text-sm font-semibold text-navy">Service needed</label>
              <select value={form.service} onChange={(e) => set("service", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent bg-white">
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-navy">Budget range</label>
              <select value={form.budget} onChange={(e) => set("budget", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent bg-white">
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-navy">Tell me about the project *</label>
            <textarea required rows={5} value={form.message} onChange={(e) => set("message", e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:border-accent"
              placeholder="What are we designing? Goals, deadline, inspiration…" />
          </div>
          {status === "error" && <p className="text-red-600 text-sm">Something went wrong — please try again.</p>}
          <button disabled={status === "sending"}
            className="anim-glow w-full bg-accent hover:bg-accent-yellow text-navy font-black text-lg py-4 rounded-full transition-all hover:scale-[1.01] disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send My Brief 🚀"}
          </button>
          <p className="text-center text-xs text-slate-400">
            Prefer direct? <a href="mailto:stephenarobayo01@gmail.com" className="text-accent font-semibold">stephenarobayo01@gmail.com</a> · <a href="tel:07066129764" className="text-accent font-semibold">0706 612 9764</a>
          </p>
        </form>
      </section>
    </div>
  );
}
