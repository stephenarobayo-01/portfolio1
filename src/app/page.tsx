import Link from "next/link";
import { db } from "@/db";
import { posts, projects, testimonials } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

const services = [
  { icon: "🎨", title: "Brand Identity", desc: "Logos, colour systems and brand guidelines that make businesses unforgettable." },
  { icon: "📱", title: "Social Media Design", desc: "Scroll-stopping graphics and campaign visuals engineered for engagement." },
  { icon: "🖨️", title: "Print Design", desc: "Flyers, posters, packaging and stationery designed to perfection in pixel and ink." },
  { icon: "📖", title: "Publication & Layout", desc: "Magazines, reports and e-books with typography that reads beautifully." },
];

export default async function HomePage() {
  const [featured, quotes, latestPosts] = await Promise.all([
    db.select().from(projects).where(eq(projects.featured, true)).orderBy(desc(projects.createdAt)).limit(6),
    db.select().from(testimonials).orderBy(desc(testimonials.createdAt)).limit(3),
    db.select().from(posts).where(eq(posts.published, true)).orderBy(desc(posts.createdAt)).limit(3),
  ]);

  return (
    <div>
      {/* HERO */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-accent-yellow/10 blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <p className="anim-fade-up text-accent-yellow font-semibold tracking-widest text-sm uppercase mb-4">
              ✦ Graphic Designer · Brand Builder
            </p>
            <h1 className="anim-fade-up-1 text-4xl md:text-6xl font-black text-white leading-tight">
              I design brands that <span className="gradient-text">demand attention</span>
            </h1>
            <p className="anim-fade-up-2 text-slate-300 mt-6 text-lg leading-relaxed max-w-lg">
              I&apos;m Stephen Arobayo — I help businesses stand out with bold identities,
              striking visuals and designs that convert lookers into loyal customers.
            </p>
            <div className="anim-fade-up-3 flex flex-wrap gap-4 mt-8">
              <Link href="/hire" className="anim-glow bg-accent hover:bg-accent-yellow text-navy font-bold px-7 py-3.5 rounded-full transition-all hover:scale-105">
                Hire Me Today →
              </Link>
              <Link href="/projects" className="border-2 border-white/25 hover:border-accent text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
                View My Work
              </Link>
            </div>
            <div className="anim-fade-up-3 flex gap-8 mt-10 text-white">
              {[["120+", "Projects delivered"], ["80+", "Happy clients"], ["5+", "Years experience"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-3xl font-black text-accent">{n}</p>
                  <p className="text-xs text-slate-400 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="anim-fade-in relative">
            <div className="anim-float rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero.jpg" alt="Stephen Arobayo design studio" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3 anim-fade-up-3">
              <span className="text-2xl">⚡</span>
              <div>
                <p className="font-bold text-navy text-sm">Fast turnaround</p>
                <p className="text-xs text-slate-500">Flyers in 24–48 hrs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-4 py-20" id="about">
        <Reveal>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="bg-navy rounded-3xl p-10 text-white relative overflow-hidden card-lift">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent/30 blur-2xl" />
              <span className="text-6xl">👨🏾‍🎨</span>
              <h3 className="text-2xl font-black mt-4">Stephen Arobayo</h3>
              <p className="text-accent-yellow font-semibold text-sm mt-1">Visual Designer & Brand Strategist</p>
              <ul className="mt-6 space-y-2 text-sm text-slate-300">
                <li>✉️ stephenarobayo01@gmail.com</li>
                <li>📞 0706 612 9764</li>
                <li>📍 Lagos, Nigeria — working worldwide</li>
              </ul>
            </div>
            <div>
              <p className="text-accent font-bold tracking-widest text-sm uppercase">About Me</p>
              <h2 className="text-3xl md:text-4xl font-black text-navy mt-2">
                Design is how I help businesses win
              </h2>
              <p className="text-slate-600 mt-5 leading-relaxed">
                For over five years I&apos;ve partnered with startups, churches, event brands and
                entrepreneurs to translate their vision into visuals that sell. My process is simple:
                listen deeply, design boldly, and deliver on time — every time.
              </p>
              <p className="text-slate-600 mt-3 leading-relaxed">
                From a single flyer to a complete brand overhaul, I obsess over the details others
                miss — because your brand deserves more than &quot;good enough&quot;.
              </p>
              <Link href="/hire" className="inline-block mt-6 text-navy font-bold border-b-2 border-accent hover:text-accent transition-colors">
                Let&apos;s build your brand →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="bg-navy py-20">
        <div className="max-w-6xl mx-auto px-4">
          <Reveal className="text-center mb-12">
            <p className="text-accent font-bold tracking-widest text-sm uppercase">What I Do</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-2">Services that move brands forward</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="bg-navy-light/60 border border-white/10 rounded-2xl p-6 h-full card-lift">
                  <span className="text-4xl">{s.icon}</span>
                  <h3 className="text-white font-bold text-lg mt-4">{s.title}</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <Reveal className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent font-bold tracking-widest text-sm uppercase">Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-black text-navy mt-2">Featured Projects</h2>
          </div>
          <Link href="/projects" className="hidden sm:block text-navy font-bold border-b-2 border-accent hover:text-accent transition-colors">
            All projects →
          </Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-md card-lift group">
                <div className="h-52 overflow-hidden bg-slate-200">
                  {p.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.thumbnailUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-5xl bg-navy-light text-accent">🎨</div>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold text-accent uppercase tracking-wide">{p.category}</span>
                  <h3 className="font-bold text-navy text-lg mt-1">{p.title}</h3>
                  <p className="text-slate-500 text-sm mt-1 line-clamp-2">{p.description}</p>
                  <Link href={`/projects/${p.id}`} className="inline-block mt-4 bg-navy hover:bg-accent hover:text-navy text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors">
                    View Project →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
          {featured.length === 0 && (
            <p className="text-slate-500 col-span-full">Projects coming soon — check back!</p>
          )}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gradient-to-br from-navy to-navy-light py-20">
        <div className="max-w-6xl mx-auto px-4">
          <Reveal className="text-center mb-12">
            <p className="text-accent font-bold tracking-widest text-sm uppercase">Testimonies</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-2">What clients say</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {quotes.map((t, i) => (
              <Reveal key={t.id} delay={i * 120}>
                <div className="bg-white rounded-2xl p-7 h-full card-lift">
                  <p className="text-accent text-lg">{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</p>
                  <p className="text-slate-700 mt-3 leading-relaxed italic">&ldquo;{t.content}&rdquo;</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-navy text-accent grid place-items-center font-black">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-bold text-navy text-sm">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            {quotes.length === 0 && <p className="text-slate-300 col-span-full text-center">Testimonials coming soon.</p>}
          </div>
        </div>
      </section>

      {/* MASTERCLASS CTA */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <Reveal>
          <div className="bg-gradient-to-r from-accent to-accent-yellow rounded-3xl p-10 md:p-14 grid md:grid-cols-[1fr_auto] gap-8 items-center relative overflow-hidden">
            <div className="absolute -left-10 -bottom-10 w-52 h-52 rounded-full bg-navy/10 blur-xl" />
            <div>
              <p className="text-navy/70 font-bold tracking-widest text-sm uppercase">🎓 Design Masterclass</p>
              <h2 className="text-3xl md:text-4xl font-black text-navy mt-2">
                Learn to design like a pro — from real client projects
              </h2>
              <p className="text-navy/80 mt-3 max-w-xl">
                Branding, colour theory, typography and the exact workflow I use for paying
                clients. Limited seats each cohort.
              </p>
            </div>
            <Link href="/masterclass" className="bg-navy text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform whitespace-nowrap shadow-xl">
              Reserve a Seat →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* BLOG PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <Reveal className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent font-bold tracking-widest text-sm uppercase">Publications</p>
            <h2 className="text-3xl md:text-4xl font-black text-navy mt-2">From the blog</h2>
          </div>
          <Link href="/blog" className="hidden sm:block text-navy font-bold border-b-2 border-accent hover:text-accent transition-colors">
            All posts →
          </Link>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {latestPosts.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <Link href={`/blog/${p.slug}`} className="block bg-white rounded-2xl overflow-hidden shadow-md card-lift group">
                <div className="h-44 overflow-hidden bg-slate-200">
                  {p.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.coverUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-4xl bg-navy text-accent">📝</div>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                  <h3 className="font-bold text-navy mt-1 group-hover:text-accent transition-colors">{p.title}</h3>
                  <p className="text-slate-500 text-sm mt-2 line-clamp-2">{p.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
          {latestPosts.length === 0 && <p className="text-slate-500 col-span-full">Blog posts coming soon.</p>}
        </div>
      </section>
    </div>
  );
}
