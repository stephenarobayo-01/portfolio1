import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/db";
import { invoices } from "@/db/schema";
import { eq } from "drizzle-orm";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG", { minimumFractionDigits: 2 });
}

export default async function InvoicePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ receipt?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const [inv] = await db.select().from(invoices).where(eq(invoices.id, Number(id)));
  if (!inv) notFound();

  const isReceipt = sp.receipt === "1" && inv.status === "paid";
  const items = inv.items ?? [];
  const total = items.reduce((s, i) => s + i.quantity * i.price, 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="no-print flex justify-between items-center mb-6">
        <Link href="/admin" className="text-navy font-semibold text-sm hover:text-accent">← Back to Studio</Link>
        <div className="flex gap-3">
          {inv.status === "paid" && (
            <Link
              href={isReceipt ? `/invoices/${inv.id}` : `/invoices/${inv.id}?receipt=1`}
              className="border-2 border-navy text-navy font-semibold text-sm px-4 py-2 rounded-full hover:bg-navy hover:text-white transition-colors"
            >
              View as {isReceipt ? "Invoice" : "Receipt"}
            </Link>
          )}
          <PrintButton />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden anim-fade-up">
        <div className="bg-navy p-8 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-lg bg-accent text-navy font-black grid place-items-center">SA</span>
              <div>
                <p className="text-white font-black">Stephen Arobayo</p>
                <p className="text-slate-400 text-xs">Graphic Design Studio</p>
              </div>
            </div>
            <p className="text-slate-400 text-xs mt-4">
              stephenarobayo01@gmail.com · 0706 612 9764
            </p>
          </div>
          <div className="text-right">
            <p className="text-accent font-black text-2xl uppercase">{isReceipt ? "Receipt" : "Invoice"}</p>
            <p className="text-white font-mono text-sm mt-1">{isReceipt ? inv.receiptNumber : inv.number}</p>
            <p className="text-slate-400 text-xs mt-2">
              Issued: {new Date(inv.createdAt).toLocaleDateString("en-GB")}
            </p>
            {inv.dueDate && !isReceipt && <p className="text-slate-400 text-xs">Due: {inv.dueDate}</p>}
            {isReceipt && inv.paidAt && (
              <p className="text-emerald-400 text-xs font-bold">Paid: {new Date(inv.paidAt).toLocaleDateString("en-GB")}</p>
            )}
          </div>
        </div>

        <div className="p-8">
          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Billed to</p>
              <p className="font-bold text-navy mt-1">{inv.clientName}</p>
              {inv.clientEmail && <p className="text-sm text-slate-500">{inv.clientEmail}</p>}
              {inv.clientPhone && <p className="text-sm text-slate-500">{inv.clientPhone}</p>}
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Status</p>
              <span
                className={`inline-block mt-1 text-xs font-bold px-3 py-1.5 rounded-full ${
                  inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                }`}
              >
                {inv.status === "paid" ? "✓ PAID" : "AWAITING PAYMENT"}
              </span>
            </div>
          </div>

          <table className="w-full mt-8 text-sm">
            <thead>
              <tr className="bg-slate-100 text-navy">
                <th className="text-left p-3 rounded-l-lg">Description</th>
                <th className="text-center p-3">Qty</th>
                <th className="text-right p-3">Price</th>
                <th className="text-right p-3 rounded-r-lg">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <tr key={idx} className="border-b border-slate-100">
                  <td className="p-3 text-slate-700">{it.description}</td>
                  <td className="p-3 text-center text-slate-500">{it.quantity}</td>
                  <td className="p-3 text-right text-slate-500">{fmt(it.price)}</td>
                  <td className="p-3 text-right font-semibold text-navy">{fmt(it.quantity * it.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end mt-6">
            <div className="bg-navy text-white rounded-xl px-8 py-4 text-right">
              <p className="text-xs uppercase tracking-widest text-slate-400">{isReceipt ? "Amount Paid" : "Total Due"}</p>
              <p className="text-2xl font-black text-accent mt-1">{fmt(total)}</p>
            </div>
          </div>

          {inv.notes && (
            <div className="mt-6 bg-slate-50 rounded-xl p-4 text-sm text-slate-600">
              <span className="font-bold text-navy">Notes: </span>
              {inv.notes}
            </div>
          )}

          <p className="mt-8 text-center text-xs text-slate-400">
            {isReceipt
              ? "Thank you for your payment! It's been a pleasure working with you. 🧡"
              : "Payment via bank transfer. Please quote the invoice number. Thank you for your business!"}
          </p>
        </div>
      </div>
    </div>
  );
}
