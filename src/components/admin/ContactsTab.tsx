"use client";

import { useState } from "react";
import type { Contact } from "@/lib/types";

const statuses = ["new", "contacted", "negotiating", "client", "closed"];

// Intelligent, persuasive follow-up generator.
// Picks tone & angle based on lead source, pipeline stage and how many nudges were sent.
function generateFollowUp(c: Contact): { subject: string; body: string } {
  const first = c.name.split(" ")[0];
  const days = Math.max(1, Math.round((Date.now() - new Date(c.createdAt).getTime()) / 86400000));
  const service = c.service || "your design project";

  if (c.source === "masterclass") {
    return {
      subject: `🎓 ${first}, your Masterclass seat is waiting!`,
      body: `Hi ${first},\n\nThank you for registering for my Design Masterclass! I noticed you signed up ${days} day(s) ago and I wanted to personally make sure you have everything you need.\n\nIn this class you'll learn the exact branding, colour and client-workflow systems I use on real paying projects — skills that pay for themselves with your very first client.\n\nSeats in each cohort are limited, so keep an eye on your inbox for the schedule. If you have any questions, just hit reply — I answer every message personally.\n\nSee you in class!\nStephen Arobayo\n📞 0706 612 9764`,
    };
  }

  if (c.followUpCount === 0) {
    return {
      subject: `${first}, about ${service} — I've been thinking about your brand`,
      body: `Hi ${first},\n\nThanks so much for reaching out about ${service}${c.company ? ` for ${c.company}` : ""} — I've genuinely been thinking about it since your message.\n\nHere's the thing: brands that invest in professional design are seen as 3x more trustworthy by customers. The sooner your visuals match the quality of what you offer, the sooner the right customers start saying yes.\n\nI currently have a slot opening this week and I'd love to reserve it for you. Shall we jump on a quick 10-minute call to align on the vision?${c.budget ? `\n\n(You mentioned a budget of ${c.budget} — I can absolutely design a package that maximises value within it.)` : ""}\n\nTalk soon,\nStephen Arobayo\n📞 0706 612 9764 · ✉️ stephenarobayo01@gmail.com`,
    };
  }

  if (c.followUpCount === 1) {
    return {
      subject: `${first}, quick one — your project slot is still reserved ⏳`,
      body: `Hi ${first},\n\nJust circling back on ${service} — I know how busy things get, so no pressure at all.\n\nA quick thought though: every week without strong visuals is a week your competitors get to make the first impression instead of you. I'd hate for you to lose that ground when we could fix it in days, not months.\n\nI've kept your slot open for now. If you reply today, I can have initial concepts to you within 72 hours of kickoff.\n\nShall we make it happen?\nStephen Arobayo\n📞 0706 612 9764`,
    };
  }

  return {
    subject: `${first}, closing the loop (+ a little something for you) 🎁`,
    body: `Hi ${first},\n\nI promise this is my last nudge about ${service} — I never want to be a pest in your inbox!\n\nBefore I close your file, I wanted to offer one thing: if timing or budget was the hesitation, I'm happy to break the project into smaller phases so we can start light and scale up as results come in. Most of my long-term clients started exactly that way.\n\nIf now's simply not the season, no hard feelings at all — just reply "later" and I'll check back in a couple of months.\n\nEither way, I'm rooting for ${c.company || "your brand"}!\n\nStephen Arobayo\n📞 0706 612 9764 · ✉️ stephenarobayo01@gmail.com`,
  };
}

export default function ContactsTab({ contacts, refresh }: { contacts: Contact[]; refresh: () => Promise<void> }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", notes: "" });
  const [preview, setPreview] = useState<{ contact: Contact; subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", email: "", phone: "", company: "", service: "", notes: "" });
    await refresh();
  }

  async function setStatus(c: Contact, status: string) {
    await fetch(`/api/contacts/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await refresh();
  }

  async function markFollowedUp(c: Contact) {
    await fetch(`/api/contacts/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "followup" }),
    });
    setPreview(null);
    await refresh();
  }

  async function remove(id: number) {
    if (!confirm("Delete this contact?")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    await refresh();
  }

  function needsFollowUp(c: Contact) {
    if (c.status === "client" || c.status === "closed") return false;
    const last = c.lastFollowUpAt ? new Date(c.lastFollowUpAt) : new Date(c.createdAt);
    return (Date.now() - last.getTime()) / 86400000 >= 2;
  }

  return (
    <div className="space-y-8">
      {/* Follow-up preview modal */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm grid place-items-center p-4" onClick={() => setPreview(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 anim-fade-up max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-black text-navy text-lg">🤖 AI-crafted follow-up for {preview.contact.name}</h3>
            <p className="text-xs text-slate-400 mt-1">
              Tone auto-selected: nudge #{preview.contact.followUpCount + 1} · source: {preview.contact.source}
            </p>
            <div className="mt-4 bg-slate-50 rounded-xl p-4 text-sm">
              <p className="font-bold text-navy">Subject: {preview.subject}</p>
              <p className="mt-3 whitespace-pre-wrap text-slate-700">{preview.body}</p>
            </div>
            <div className="flex gap-2 mt-4 flex-wrap text-sm font-bold">
              {preview.contact.email && (
                <a
                  href={`mailto:${preview.contact.email}?subject=${encodeURIComponent(preview.subject)}&body=${encodeURIComponent(preview.body)}`}
                  onClick={() => markFollowedUp(preview.contact)}
                  className="bg-accent text-navy px-4 py-2.5 rounded-full"
                >
                  ✉️ Send via Email
                </a>
              )}
              {preview.contact.phone && (
                <a
                  href={`https://wa.me/${preview.contact.phone.replace(/\D/g, "").replace(/^0/, "234")}?text=${encodeURIComponent(preview.body)}`}
                  target="_blank" rel="noreferrer"
                  onClick={() => markFollowedUp(preview.contact)}
                  className="bg-emerald-500 text-white px-4 py-2.5 rounded-full"
                >
                  💬 Send via WhatsApp
                </a>
              )}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${preview.subject}\n\n${preview.body}`);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="border border-slate-300 text-slate-600 px-4 py-2.5 rounded-full"
              >
                {copied ? "✓ Copied!" : "📋 Copy"}
              </button>
              <button onClick={() => markFollowedUp(preview.contact)} className="text-slate-400 px-2">
                Mark sent
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add contact */}
      <form onSubmit={add} className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="font-black text-navy text-lg mb-4">➕ Save a contact</h3>
        <p className="text-xs text-slate-400 -mt-3 mb-4">
          Leads from the Hire form, Masterclass and Live Chat are saved here automatically — you can also add them manually.
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Service interest" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        </div>
        <button className="mt-4 bg-navy text-white font-bold px-6 py-2.5 rounded-full text-sm hover:bg-navy-light transition-colors">
          Save Contact
        </button>
      </form>

      {/* Contacts list */}
      <div className="space-y-3">
        {contacts.map((c) => (
          <div key={c.id} className={`bg-white rounded-2xl shadow-md p-5 card-lift ${needsFollowUp(c) ? "ring-2 ring-accent/60" : ""}`}>
            <div className="flex justify-between items-start gap-3 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-bold text-navy">{c.name}</p>
                  <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">via {c.source}</span>
                  {needsFollowUp(c) && (
                    <span className="text-[10px] font-bold bg-accent/20 text-accent px-2 py-0.5 rounded-full animate-pulse">⏰ follow up due</span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {[c.email, c.phone, c.company, c.service, c.budget].filter(Boolean).join(" · ")}
                </p>
                {c.notes && <p className="text-xs text-slate-500 mt-1.5 italic line-clamp-2">&ldquo;{c.notes}&rdquo;</p>}
                <p className="text-[10px] text-slate-300 mt-1">
                  Added {new Date(c.createdAt).toLocaleDateString("en-GB")} · {c.followUpCount} follow-up(s) sent
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <select value={c.status} onChange={(e) => setStatus(c, e.target.value)}
                  className="text-xs font-bold border border-slate-200 rounded-full px-3 py-1.5 bg-slate-50">
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
                <div className="flex gap-2 text-xs font-bold">
                  <button
                    onClick={() => { const g = generateFollowUp(c); setPreview({ contact: c, ...g }); }}
                    className="bg-accent text-navy px-3 py-1.5 rounded-full"
                  >
                    🤖 Generate follow-up
                  </button>
                  <button onClick={() => remove(c.id)} className="text-red-400 px-1">✕</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {contacts.length === 0 && <p className="text-slate-400 text-center py-10">No contacts yet — they&apos;ll appear automatically from your forms and chat.</p>}
      </div>
    </div>
  );
}
