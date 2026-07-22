import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [p] = await db.select().from(projects).where(eq(projects.id, Number(id)));
  if (!p) notFound();

  return (
    <div>
      <section className="bg-navy py-14">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/projects" className="text-accent text-sm font-semibold hover:text-accent-yellow">← Back to projects</Link>
          <p className="anim-fade-up text-accent-yellow font-bold tracking-widest text-xs uppercase mt-4">{p.category}</p>
          <h1 className="anim-fade-up-1 text-3xl md:text-5xl font-black text-white mt-2">{p.title}</h1>
          {p.completed && (
            <span className="anim-fade-up-2 inline-block mt-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
              ✓ Project completed & delivered
            </span>
          )}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <Reveal>
          <div className="rounded-3xl overflow-hidden shadow-2xl bg-slate-200">
            {p.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.thumbnailUrl} alt={p.title} className="w-full object-cover" />
            ) : (
              <div className="h-72 grid place-items-center text-6xl bg-navy-light text-accent">🎨</div>
            )}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <h2 className="text-2xl font-black text-navy">About this project</h2>
          <p className="text-slate-600 mt-4 leading-relaxed whitespace-pre-wrap">
            {p.description || "Full case study coming soon."}
          </p>
          {p.clientName && (
            <p className="mt-4 text-sm text-slate-500">
              <span className="font-semibold text-navy">Client:</span> {p.clientName}
            </p>
          )}
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap gap-4">
          {p.projectUrl && (
            <a
              href={p.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="anim-glow bg-accent hover:bg-accent-yellow text-navy font-bold px-7 py-3 rounded-full transition-colors"
            >
              🔗 Open Full Project Display
            </a>
          )}
          <Link href="/hire" className="bg-navy text-white font-bold px-7 py-3 rounded-full hover:bg-navy-light transition-colors">
            Want something like this? Hire me →
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
