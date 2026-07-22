import { NextResponse } from "next/server";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.content) {
    return NextResponse.json({ error: "Name and content required" }, { status: 400 });
  }
  const [row] = await db
    .insert(testimonials)
    .values({
      name: body.name,
      role: body.role || "",
      content: body.content,
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (id) await db.delete(testimonials).where(eq(testimonials.id, id));
  return NextResponse.json({ ok: true });
}
