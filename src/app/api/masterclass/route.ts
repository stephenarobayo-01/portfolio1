import { NextResponse } from "next/server";
import { db } from "@/db";
import { registrations, contacts } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(registrations).orderBy(desc(registrations.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.email) {
    return NextResponse.json({ error: "Name and email required" }, { status: 400 });
  }
  const [row] = await db
    .insert(registrations)
    .values({ name: body.name, email: body.email, phone: body.phone || "" })
    .returning();
  // Also save as a CRM contact for follow-up automation
  await db.insert(contacts).values({
    name: body.name,
    email: body.email,
    phone: body.phone || "",
    service: "Masterclass",
    source: "masterclass",
    status: "new",
    notes: "Registered for the Design Masterclass",
  });
  return NextResponse.json({ ok: true, id: row.id }, { status: 201 });
}
