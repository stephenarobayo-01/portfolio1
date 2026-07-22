import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p] = await db.select().from(posts).where(eq(posts.slug, slug));
  if (!p || !p.published) notFound();

  return (
    <article>
      <section className="bg-navy py-14">
        <div className="max-w-3xl mx-auto px-4">
          <Link href="/blog" className="text-accent text-sm font-semibold hover:text-accent-yellow">← All posts</Link>
          <h1 className="anim-fade-up text-3xl md:text-5xl font-black text-white mt-4 leading-tight">{p.title}</h1>
          <p className="anim-fade-up-1 text-slate-400 mt-4 text-sm">
            By Stephen Arobayo · {new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </section>

      {p.coverUrl && (
        <div className="max-w-3xl mx-auto px-4 -mt-6 anim-fade-in">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.coverUrl} alt={p.title} className="w-full object-cover max-h-[420px]" />
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-slate-700 leading-8 whitespace-pre-wrap text-lg">{p.content}</div>

        <div className="mt-14 bg-navy rounded-2xl p-8 text-center">
          <h3 className="text-white font-black text-2xl">Enjoyed this? Let&apos;s work together</h3>
          <p className="text-slate-300 mt-2 text-sm">Bold brands start with one conversation.</p>
          <Link href="/hire" className="inline-block mt-5 bg-accent hover:bg-accent-yellow text-navy font-bold px-7 py-3 rounded-full transition-colors">
            Hire Me →
          </Link>
        </div>
      </div>
    </article>
  );
}
