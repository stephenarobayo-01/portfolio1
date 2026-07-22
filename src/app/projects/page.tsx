import Link from "next/link";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { desc } from "drizzle-orm";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const rows = await db.select().from(projects).orderBy(desc(projects.createdAt));

  return (
    <div>
      <section className="bg-navy py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="anim-fade-up text-accent font-bold tracking-widest text-sm uppercase">Portfolio</p>
          <h1 className="anim-fade-up-1 text-4xl md:text-5xl font-black text-white mt-2">My Projects</h1>
          <p className="anim-fade-up-2 text-slate-300 mt-4 max-w-xl mx-auto">
            A selection of brand identities, campaigns and designs I&apos;ve crafted for clients.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rows.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 80}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-md card-lift group">
                <div className="h-52 overflow-hidden bg-slate-200 relative">
                  {p.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.thumbnailUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-5xl bg-navy-light text-accent">🎨</div>
                  )}
                  {p.completed && (
                    <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      ✓ Completed
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold text-accent uppercase tracking-wide">{p.category}</span>
                  <h3 className="font-bold text-navy text-lg mt-1">{p.title}</h3>
                  <p className="text-slate-500 text-sm mt-1 line-clamp-2">{p.description}</p>
                  <Link
                    href={`/projects/${p.id}`}
                    className="inline-block mt-4 bg-navy hover:bg-accent hover:text-navy text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
          {rows.length === 0 && <p className="text-slate-500 col-span-full text-center py-10">No projects yet.</p>}
        </div>
      </section>
    </div>
  );
}
