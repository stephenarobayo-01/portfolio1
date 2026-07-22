"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/masterclass", label: "Masterclass" },
  { href: "/admin", label: "Studio" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-lg bg-accent text-navy font-black grid place-items-center text-lg group-hover:rotate-6 transition-transform">
            SA
          </span>
          <span className="text-white font-bold tracking-tight">
            Stephen<span className="text-accent">.</span>Arobayo
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href ? "text-accent" : "text-slate-300 hover:text-accent-yellow"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/hire"
            className="anim-glow bg-accent hover:bg-accent-yellow text-navy font-semibold text-sm px-4 py-2 rounded-full transition-colors"
          >
            Hire Me
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-navy-deep px-4 pb-4 flex flex-col gap-3 anim-fade-in">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-slate-200 hover:text-accent py-1"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/hire"
            onClick={() => setOpen(false)}
            className="bg-accent text-navy font-semibold px-4 py-2 rounded-full text-center"
          >
            Hire Me
          </Link>
        </nav>
      )}
    </header>
  );
}
