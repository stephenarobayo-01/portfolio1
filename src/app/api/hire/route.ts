import { NextResponse } from "next/server";
import { db } from "@/db";
import { contacts } from "@/db/schema";

export const dynamic = "force-dynamic";

// Hire-me form: automatically saves the lead's name, email, phone into the CRM
export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.email) {
    return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
  }
  const [row] = await db
    .insert(contacts)
    .values({
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      company: body.company || "",
      service: body.service || "",
      budget: body.budget || "",
      notes: body.message || "",
      source: "hire",
      status: "new",
    })
    .returning();
  return NextResponse.json({ ok: true, id: row.id }, { status: 201 });
}
