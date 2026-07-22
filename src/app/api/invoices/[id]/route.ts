import { NextResponse } from "next/server";
import { db } from "@/db";
import { invoices } from "@/db/schema";
import { eq, isNotNull } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [row] = await db.select().from(invoices).where(eq(invoices.id, Number(id)));
  return NextResponse.json(row ?? { error: "Not found" }, { status: row ? 200 : 404 });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  if (body.action === "markPaid") {
    // Auto-generate a receipt number when the invoice is paid
    const paidOnes = await db
      .select({ id: invoices.id })
      .from(invoices)
      .where(isNotNull(invoices.receiptNumber));
    const receiptNumber = `RCP-${new Date().getFullYear()}-${String(paidOnes.length + 1).padStart(4, "0")}`;
    const [row] = await db
      .update(invoices)
      .set({ status: "paid", paidAt: new Date(), receiptNumber })
      .where(eq(invoices.id, Number(id)))
      .returning();
    return NextResponse.json(row);
  }

  const [row] = await db
    .update(invoices)
    .set({
      ...(body.status !== undefined && { status: body.status }),
      ...(body.notes !== undefined && { notes: body.notes }),
    })
    .where(eq(invoices.id, Number(id)))
    .returning();
  return NextResponse.json(row ?? { error: "Not found" }, { status: row ? 200 : 404 });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await db.delete(invoices).where(eq(invoices.id, Number(id)));
  return NextResponse.json({ ok: true });
}
