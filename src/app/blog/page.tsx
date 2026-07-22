import Link from "next/link";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const rows = await db
    .select()
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(desc(posts.createdAt));

  return (
    <div>
      <section className="bg-navy py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="anim-fade-up text-accent font-bold tracking-widest text-sm uppercase">Publications</p>
          <h1 className="anim-fade-up-1 text-4xl md:text-5xl font-black text-white mt-2">The Design Blog</h1>
          <p className="anim-fade-up-2 text-slate-300 mt-4 max-w-xl mx-auto">
            Thoughts on branding, creativity and running a design business.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rows.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 80}>
            <Link href={`/blog/${p.slug}`} className="block bg-white rounded-2xl overflow-hidden shadow-md card-lift group h-full">
              <div className="h-44 overflow-hidden bg-slate-200">
                {p.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.coverUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full grid place-items-center text-4xl bg-navy text-accent">📝</div>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-400">
                  {new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                </p>
                <h3 className="font-bold text-navy mt-1 group-hover:text-accent transition-colors">{p.title}</h3>
                <p className="text-slate-500 text-sm mt-2 line-clamp-3">{p.excerpt}</p>
                <span className="inline-block mt-3 text-accent font-semibold text-sm">Read more →</span>
              </div>
            </Link>
          </Reveal>
        ))}
        {rows.length === 0 && <p className="text-slate-500 col-span-full text-center py-10">No posts yet.</p>}
      </section>
    </div>
  );
}
