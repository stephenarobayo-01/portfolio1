import { NextResponse } from "next/server";
import { db } from "@/db";
import { invoices, type InvoiceItem } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(invoices).orderBy(desc(invoices.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.clientName) {
    return NextResponse.json({ error: "Client name required" }, { status: 400 });
  }
  const items: InvoiceItem[] = Array.isArray(body.items)
    ? body.items
        .filter((i: InvoiceItem) => i.description)
        .map((i: InvoiceItem) => ({
          description: String(i.description),
          quantity: Number(i.quantity) || 1,
          price: Number(i.price) || 0,
        }))
    : [];

  // Auto-generate invoice number: INV-YYYY-XXXX
  const year = new Date().getFullYear();
  const existing = await db.select({ id: invoices.id }).from(invoices);
  const number = `INV-${year}-${String(existing.length + 1).padStart(4, "0")}`;

  const [row] = await db
    .insert(invoices)
    .values({
      number,
      clientName: body.clientName,
      clientEmail: body.clientEmail || "",
      clientPhone: body.clientPhone || "",
      items,
      notes: body.notes || "",
      status: "sent",
      dueDate: body.dueDate || "",
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}
