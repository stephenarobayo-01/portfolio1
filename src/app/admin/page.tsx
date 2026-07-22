"use client";

import { useCallback, useEffect, useState } from "react";
import type { Contact, Invoice, Post, Project, Testimonial } from "@/lib/types";
import ProjectsTab from "@/components/admin/ProjectsTab";
import InvoicesTab from "@/components/admin/InvoicesTab";
import ContactsTab from "@/components/admin/ContactsTab";
import ContentTab from "@/components/admin/ContentTab";

const tabs = [
  { key: "overview", label: "📊 Overview" },
  { key: "projects", label: "🎨 Projects" },
  { key: "invoices", label: "🧾 Invoices & Receipts" },
  { key: "contacts", label: "👥 Contacts & Follow-ups" },
  { key: "content", label: "📝 Blog & Testimonies" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function AdminPage() {
  const [tab, setTab] = useState<TabKey>("overview");
  const [projects, setProjects] = useState<Project[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [pr, inv, ct, po, te] = await Promise.all([
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/invoices").then((r) => r.json()),
      fetch("/api/contacts").then((r) => r.json()),
      fetch("/api/posts").then((r) => r.json()),
      fetch("/api/testimonials").then((r) => r.json()),
    ]);
    setProjects(pr);
    setInvoices(inv);
    setContacts(ct);
    setPosts(po);
    setTestimonials(te);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const unpaid = invoices.filter((i) => i.status !== "paid");
  const newLeads = contacts.filter((c) => c.status === "new");
  const needFollowUp = contacts.filter((c) => {
    if (c.status === "client" || c.status === "closed") return false;
    const last = c.lastFollowUpAt ? new Date(c.lastFollowUpAt) : new Date(c.createdAt);
    return (Date.now() - last.getTime()) / 86400000 >= 2;
  });
  const doneNotNotified = projects.filter((p) => p.completed && !p.clientNotified && p.clientEmail);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="anim-fade-up">
        <p className="text-accent font-bold tracking-widest text-xs uppercase">Studio Dashboard</p>
        <h1 className="text-3xl md:text-4xl font-black text-navy mt-1">Welcome back, Stephen 👋</h1>
        <p className="text-slate-500 text-sm mt-1">
          Your automated back office — invoices, receipts, contacts, follow-ups and publishing.
        </p>
      </div>

      <div className="flex gap-2 mt-8 overflow-x-auto pb-2 no-print">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
              tab === t.key ? "bg-navy text-white shadow-lg scale-105" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-24 text-center text-slate-400 animate-pulse">Loading your studio…</div>
      ) : (
        <div className="mt-8 anim-fade-in" key={tab}>
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Projects", value: projects.length, icon: "🎨", sub: `${projects.filter((p) => p.completed).length} completed` },
                  { label: "Unpaid invoices", value: unpaid.length, icon: "🧾", sub: `${invoices.length} total issued` },
                  { label: "New leads", value: newLeads.length, icon: "✨", sub: `${contacts.length} contacts saved` },
                  { label: "Need follow-up", value: needFollowUp.length, icon: "⏰", sub: "2+ days no contact" },
                ].map((s, i) => (
                  <div key={s.label} className={`bg-white rounded-2xl p-6 shadow-md card-lift anim-fade-up-${Math.min(i, 3)}`}>
                    <span className="text-3xl">{s.icon}</span>
                    <p className="text-3xl font-black text-navy mt-2">{s.value}</p>
                    <p className="text-sm font-semibold text-slate-600">{s.label}</p>
                    <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
                  </div>
                ))}
              </div>

              {(needFollowUp.length > 0 || doneNotNotified.length > 0) && (
                <div className="bg-gradient-to-r from-accent to-accent-yellow rounded-2xl p-6">
                  <h3 className="font-black text-navy text-lg">🤖 Smart Assistant Suggestions</h3>
                  <ul className="mt-3 space-y-2 text-sm text-navy/90">
                    {needFollowUp.slice(0, 3).map((c) => (
                      <li key={c.id} className="bg-white/60 rounded-xl px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                        <span>⏰ <b>{c.name}</b> ({c.source}) hasn&apos;t heard from you in a while — send a persuasive follow-up.</span>
                        <button onClick={() => setTab("contacts")} className="bg-navy text-white text-xs font-bold px-3 py-1.5 rounded-full">
                          Follow up →
                        </button>
                      </li>
                    ))}
                    {doneNotNotified.map((p) => (
                      <li key={`p${p.id}`} className="bg-white/60 rounded-xl px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                        <span>🎉 <b>{p.title}</b> is completed — notify {p.clientName || "the client"} it&apos;s ready!</span>
                        <button onClick={() => setTab("projects")} className="bg-navy text-white text-xs font-bold px-3 py-1.5 rounded-full">
                          Notify →
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <h3 className="font-black text-navy">Latest leads</h3>
                  <ul className="mt-3 divide-y divide-slate-100 text-sm">
                    {contacts.slice(0, 5).map((c) => (
                      <li key={c.id} className="py-2.5 flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-navy">{c.name}</p>
                          <p className="text-xs text-slate-400">{c.email || c.phone} · via {c.source}</p>
                        </div>
                        <span className="text-xs bg-slate-100 px-2 py-1 rounded-full text-slate-500">{c.status}</span>
                      </li>
                    ))}
                    {contacts.length === 0 && <li className="py-3 text-slate-400">No contacts yet.</li>}
                  </ul>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <h3 className="font-black text-navy">Recent invoices</h3>
                  <ul className="mt-3 divide-y divide-slate-100 text-sm">
                    {invoices.slice(0, 5).map((inv) => (
                      <li key={inv.id} className="py-2.5 flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-navy">{inv.number}</p>
                          <p className="text-xs text-slate-400">{inv.clientName}</p>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                          {inv.status}
                        </span>
                      </li>
                    ))}
                    {invoices.length === 0 && <li className="py-3 text-slate-400">No invoices yet.</li>}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {tab === "projects" && <ProjectsTab projects={projects} refresh={refresh} />}
          {tab === "invoices" && <InvoicesTab invoices={invoices} contacts={contacts} refresh={refresh} />}
          {tab === "contacts" && <ContactsTab contacts={contacts} refresh={refresh} />}
          {tab === "content" && <ContentTab posts={posts} testimonials={testimonials} refresh={refresh} />}
        </div>
      )}
    </div>
  );
}
