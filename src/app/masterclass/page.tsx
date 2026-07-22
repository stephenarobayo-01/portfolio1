"use client";

import { useState } from "react";

const modules = [
  { icon: "🧭", title: "Brand Strategy Foundations", desc: "How to think before you design — positioning, audience and message." },
  { icon: "🎨", title: "Colour & Typography Mastery", desc: "Build palettes and type systems that feel expensive." },
  { icon: "🖥️", title: "Tools & Workflow", desc: "My exact process from brief to final delivery, step by step." },
  { icon: "💼", title: "Getting Paying Clients", desc: "Pricing, invoicing, follow-ups and turning one job into ten." },
];

export default function MasterclassPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/masterclass", {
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

  return (
    <div>
      <section className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <p className="anim-fade-up text-accent font-bold tracking-widest text-sm uppercase">🎓 Masterclass</p>
          <h1 className="anim-fade-up-1 text-4xl md:text-5xl font-black text-white mt-2">
            The Design Masterclass by <span className="gradient-text">Stephen Arobayo</span>
          </h1>
          <p className="anim-fade-up-2 text-slate-300 mt-5 max-w-2xl mx-auto">
            A hands-on class where I teach the exact skills and business systems I use with real
            paying clients. No fluff — just design that sells.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-2 gap-6">
          {modules.map((m, i) => (
            <div key={m.title} className={`bg-white rounded-2xl p-7 shadow-md card-lift anim-fade-up-${Math.min(i, 3)}`}>
              <span className="text-4xl">{m.icon}</span>
              <h3 className="font-bold text-navy text-lg mt-3">{m.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-xl mx-auto px-4 pb-20">
        {status === "done" ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center anim-fade-up">
            <span className="text-6xl">✅</span>
            <h2 className="text-2xl font-black text-navy mt-4">Seat reserved!</h2>
            <p className="text-slate-600 mt-2">
              You&apos;re on the list. Stephen will email you the class schedule and details shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="bg-gradient-to-br from-navy to-navy-light rounded-3xl shadow-xl p-8 space-y-4">
            <h2 className="text-white font-black text-2xl text-center">Reserve your seat 🔥</h2>
            <p className="text-slate-300 text-sm text-center">Limited spots per cohort — early birds get bonuses.</p>
            <input required placeholder="Full name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-accent" />
            <input required type="email" placeholder="Email address" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-accent" />
            <input placeholder="Phone / WhatsApp (optional)" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-accent" />
            {status === "error" && <p className="text-red-400 text-sm">Something went wrong — try again.</p>}
            <button disabled={status === "sending"}
              className="anim-glow w-full bg-accent hover:bg-accent-yellow text-navy font-black py-4 rounded-full transition-colors disabled:opacity-60">
              {status === "sending" ? "Reserving…" : "Reserve My Seat →"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
