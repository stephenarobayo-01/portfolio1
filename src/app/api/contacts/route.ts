import { NextResponse } from "next/server";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  const [row] = await db
    .insert(contacts)
    .values({
      name: body.name,
      email: body.email || "",
      phone: body.phone || "",
      company: body.company || "",
      service: body.service || "",
      budget: body.budget || "",
      notes: body.notes || "",
      source: body.source || "manual",
      status: body.status || "new",
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}
