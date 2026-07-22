import { NextResponse } from "next/server";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  const rows = await db.select().from(posts).orderBy(desc(posts.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.title) return NextResponse.json({ error: "Title required" }, { status: 400 });
  const slug = (body.slug ? slugify(body.slug) : slugify(body.title)) + "-" + Date.now().toString(36).slice(-4);
  const [row] = await db
    .insert(posts)
    .values({
      title: body.title,
      slug,
      excerpt: body.excerpt || "",
      content: body.content || "",
      coverUrl: body.coverUrl || "",
      published: body.published !== false,
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}
