import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-lg bg-accent text-navy font-black grid place-items-center">SA</span>
            <span className="text-white font-bold">Stephen Arobayo</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Graphic designer crafting bold brand identities, print and digital
            experiences that make businesses unforgettable.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/projects" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/blog" className="hover:text-accent">Blog</Link></li>
            <li><Link href="/masterclass" className="hover:text-accent">Masterclass</Link></li>
            <li><Link href="/hire" className="hover:text-accent">Hire Me</Link></li>
            <li><Link href="/admin" className="hover:text-accent">Studio Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:stephenarobayo01@gmail.com" className="hover:text-accent">
                ✉️ stephenarobayo01@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:07066129764" className="hover:text-accent">📞 0706 612 9764</a>
            </li>
            <li>
              <a
                href="https://wa.me/2347066129764"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent"
              >
                💬 WhatsApp me
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Stephen Arobayo · Designed with 🧡 in navy &amp; orange
      </div>
    </footer>
  );
}
