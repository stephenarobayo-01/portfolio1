"use client";

import { useState } from "react";
import type { Contact, Invoice, InvoiceItem } from "@/lib/types";

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function InvoicesTab({
  invoices,
  contacts,
  refresh,
}: {
  invoices: Invoice[];
  contacts: Contact[];
  refresh: () => Promise<void>;
}) {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>([{ description: "", quantity: 1, price: 0 }]);
  const [saving, setSaving] = useState(false);

  const total = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0);

  function setItem(idx: number, k: keyof InvoiceItem, v: string) {
    setItems((arr) => arr.map((it, i) => (i === idx ? { ...it, [k]: k === "description" ? v : Number(v) } : it)));
  }

  function pickContact(id: string) {
    const c = contacts.find((x) => x.id === Number(id));
    if (c) {
      setClientName(c.name);
      setClientEmail(c.email);
      setClientPhone(c.phone);
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientName, clientEmail, clientPhone, dueDate, notes, items }),
    });
    setClientName(""); setClientEmail(""); setClientPhone(""); setDueDate(""); setNotes("");
    setItems([{ description: "", quantity: 1, price: 0 }]);
    setSaving(false);
    await refresh();
  }

  async function markPaid(id: number) {
    await fetch(`/api/invoices/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "markPaid" }),
    });
    await refresh();
  }

  async function remove(id: number) {
    if (!confirm("Delete this invoice?")) return;
    await fetch(`/api/invoices/${id}`, { method: "DELETE" });
    await refresh();
  }

  function emailInvoice(inv: Invoice) {
    const tot = inv.items.reduce((s, i) => s + i.quantity * i.price, 0);
    const isPaid = inv.status === "paid";
    const subject = encodeURIComponent(
      isPaid ? `Receipt ${inv.receiptNumber} — Thank you for your payment!` : `Invoice ${inv.number} from Stephen Arobayo Design`
    );
    const link = `${window.location.origin}/invoices/${inv.id}${isPaid ? "?receipt=1" : ""}`;
    const body = encodeURIComponent(
      isPaid
        ? `Hi ${inv.clientName},\n\nThank you for your payment of ${fmt(tot)}! 🎉 Your official receipt (${inv.receiptNumber}) is ready here:\n${link}\n\nIt's been a pleasure working with you — I look forward to our next project together!\n\nStephen Arobayo\n0706 612 9764`
        : `Hi ${inv.clientName},\n\nThank you for choosing me for your project! Please find your invoice (${inv.number}) for ${fmt(tot)} here:\n${link}\n\n${inv.dueDate ? `Payment is due by ${inv.dueDate}. ` : ""}Once payment is confirmed, your receipt is generated automatically.\n\nWarm regards,\nStephen Arobayo\n0706 612 9764\nstephenarobayo01@gmail.com`
    );
    window.open(`mailto:${inv.clientEmail}?subject=${subject}&body=${body}`);
  }

  return (
    <div className="grid lg:grid-cols-[400px_1fr] gap-8 items-start">
      <form onSubmit={create} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
        <h3 className="font-black text-navy text-lg">🧾 Auto-generate invoice</h3>
        <p className="text-xs text-slate-400 -mt-2">Invoice numbers are generated automatically (INV-YEAR-####). Receipts are auto-created on payment.</p>

        {contacts.length > 0 && (
          <select onChange={(e) => pickContact(e.target.value)} defaultValue=""
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-accent">
            <option value="" disabled>⚡ Auto-fill from saved contacts…</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>{c.name} {c.email && `(${c.email})`}</option>
            ))}
          </select>
        )}

        <input required placeholder="Client name" value={clientName} onChange={(e) => setClientName(e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        <div className="grid grid-cols-2 gap-3">
          <input placeholder="Client email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Client phone" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase">Due date</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
            className="mt-1 w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase">Line items</label>
          {items.map((it, i) => (
            <div key={i} className="grid grid-cols-[1fr_56px_90px_28px] gap-2">
              <input placeholder="Description" value={it.description} onChange={(e) => setItem(i, "description", e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent" />
              <input type="number" min={1} value={it.quantity} onChange={(e) => setItem(i, "quantity", e.target.value)}
                className="border border-slate-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-accent" />
              <input type="number" min={0} placeholder="₦" value={it.price || ""} onChange={(e) => setItem(i, "price", e.target.value)}
                className="border border-slate-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-accent" />
              <button type="button" onClick={() => setItems((a) => a.filter((_, x) => x !== i))} className="text-red-400 text-lg">✕</button>
            </div>
          ))}
          <button type="button" onClick={() => setItems((a) => [...a, { description: "", quantity: 1, price: 0 }])}
            className="text-accent text-sm font-bold">+ Add item</button>
        </div>

        <textarea rows={2} placeholder="Notes (payment details, terms…)" value={notes} onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />

        <div className="flex items-center justify-between bg-navy rounded-xl px-4 py-3">
          <span className="text-slate-300 text-sm">Total</span>
          <span className="text-accent font-black text-xl">{fmt(total)}</span>
        </div>

        <button disabled={saving} className="w-full bg-accent hover:bg-accent-yellow text-navy font-bold py-3 rounded-full text-sm transition-colors disabled:opacity-60">
          {saving ? "Generating…" : "⚡ Generate Invoice"}
        </button>
      </form>

      <div className="space-y-4">
        {invoices.map((inv) => {
          const tot = inv.items.reduce((s, i) => s + i.quantity * i.price, 0);
          return (
            <div key={inv.id} className="bg-white rounded-2xl shadow-md p-5 card-lift">
              <div className="flex justify-between items-start flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-black text-navy font-mono">{inv.number}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {inv.status}
                    </span>
                    {inv.receiptNumber && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 font-mono">{inv.receiptNumber}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{inv.clientName} {inv.clientEmail && `· ${inv.clientEmail}`}</p>
                </div>
                <p className="font-black text-navy text-xl">{fmt(tot)}</p>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap text-xs font-semibold">
                <a href={`/invoices/${inv.id}`} className="bg-navy text-white px-3 py-1.5 rounded-full">View / Print invoice</a>
                {inv.status !== "paid" ? (
                  <button onClick={() => markPaid(inv.id)} className="bg-emerald-500 text-white px-3 py-1.5 rounded-full">
                    💰 Mark paid → auto receipt
                  </button>
                ) : (
                  <a href={`/invoices/${inv.id}?receipt=1`} className="bg-accent text-navy px-3 py-1.5 rounded-full">View receipt</a>
                )}
                {inv.clientEmail && (
                  <button onClick={() => emailInvoice(inv)} className="border border-slate-300 text-slate-600 px-3 py-1.5 rounded-full">
                    ✉️ Email {inv.status === "paid" ? "receipt" : "invoice"}
                  </button>
                )}
                <button onClick={() => remove(inv.id)} className="text-red-500 px-2">Delete</button>
              </div>
            </div>
          );
        })}
        {invoices.length === 0 && <p className="text-slate-400 text-center py-10">No invoices yet — generate your first one!</p>}
      </div>
    </div>
  );
}
