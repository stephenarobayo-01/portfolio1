import { NextResponse } from "next/server";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  if (body.action === "followup") {
    const [row] = await db
      .update(contacts)
      .set({
        followUpCount: sql`${contacts.followUpCount} + 1`,
        lastFollowUpAt: new Date(),
        status: "contacted",
      })
      .where(eq(contacts.id, Number(id)))
      .returning();
    return NextResponse.json(row);
  }

  const [row] = await db
    .update(contacts)
    .set({
      ...(body.name !== undefined && { name: body.name }),
      ...(body.email !== undefined && { email: body.email }),
      ...(body.phone !== undefined && { phone: body.phone }),
      ...(body.company !== undefined && { company: body.company }),
      ...(body.service !== undefined && { service: body.service }),
      ...(body.budget !== undefined && { budget: body.budget }),
      ...(body.notes !== undefined && { notes: body.notes }),
      ...(body.status !== undefined && { status: body.status }),
    })
    .where(eq(contacts.id, Number(id)))
    .returning();
  return NextResponse.json(row ?? { error: "Not found" }, { status: row ? 200 : 404 });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await db.delete(contacts).where(eq(contacts.id, Number(id)));
  return NextResponse.json({ ok: true });
}
