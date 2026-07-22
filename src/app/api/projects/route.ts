import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(projects).orderBy(desc(projects.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const [row] = await db
    .insert(projects)
    .values({
      title: body.title,
      category: body.category || "Branding",
      description: body.description || "",
      thumbnailUrl: body.thumbnailUrl || "",
      projectUrl: body.projectUrl || "",
      clientName: body.clientName || "",
      clientEmail: body.clientEmail || "",
      completed: !!body.completed,
      featured: body.featured !== false,
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}
