"use client";

import { useState } from "react";
import type { Post, Testimonial } from "@/lib/types";

export default function ContentTab({
  posts,
  testimonials,
  refresh,
}: {
  posts: Post[];
  testimonials: Testimonial[];
  refresh: () => Promise<void>;
}) {
  const [post, setPost] = useState({ title: "", excerpt: "", content: "", coverUrl: "" });
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [quote, setQuote] = useState({ name: "", role: "", content: "", rating: 5 });
  const [saving, setSaving] = useState(false);

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const url = editingPostId ? `/api/posts/${editingPostId}` : "/api/posts";
    await fetch(url, {
      method: editingPostId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });
    setPost({ title: "", excerpt: "", content: "", coverUrl: "" });
    setEditingPostId(null);
    setSaving(false);
    await refresh();
  }

  async function togglePublish(p: Post) {
    await fetch(`/api/posts/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !p.published }),
    });
    await refresh();
  }

  async function removePost(id: number) {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    await refresh();
  }

  async function saveQuote(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quote),
    });
    setQuote({ name: "", role: "", content: "", rating: 5 });
    await refresh();
  }

  async function removeQuote(id: number) {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/testimonials?id=${id}`, { method: "DELETE" });
    await refresh();
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* BLOG */}
      <div className="space-y-6">
        <form onSubmit={savePost} className="bg-white rounded-2xl shadow-md p-6 space-y-3">
          <h3 className="font-black text-navy text-lg">📝 {editingPostId ? "Edit publication" : "Publish to blog"}</h3>
          <input required placeholder="Post title" value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Short excerpt (shown in previews)" value={post.excerpt} onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Cover image URL (optional)" value={post.coverUrl} onChange={(e) => setPost({ ...post, coverUrl: e.target.value })}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <textarea required rows={7} placeholder="Write your article…" value={post.content} onChange={(e) => setPost({ ...post, content: e.target.value })}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <div className="flex gap-2">
            <button disabled={saving} className="flex-1 bg-accent hover:bg-accent-yellow text-navy font-bold py-3 rounded-full text-sm transition-colors disabled:opacity-60">
              {saving ? "Saving…" : editingPostId ? "Update Post" : "🚀 Publish Post"}
            </button>
            {editingPostId && (
              <button type="button" onClick={() => { setEditingPostId(null); setPost({ title: "", excerpt: "", content: "", coverUrl: "" }); }}
                className="px-4 rounded-full border border-slate-300 text-sm text-slate-500">Cancel</button>
            )}
          </div>
        </form>

        <div className="space-y-3">
          {posts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow-md p-4 flex justify-between items-center gap-3 flex-wrap">
              <div className="min-w-0">
                <p className="font-bold text-navy truncate">{p.title}</p>
                <p className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString("en-GB")} · {p.published ? "🟢 live" : "⚪ draft"}</p>
              </div>
              <div className="flex gap-2 text-xs font-bold">
                <button onClick={() => togglePublish(p)} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
                  {p.published ? "Unpublish" : "Publish"}
                </button>
                <button
                  onClick={() => { setEditingPostId(p.id); setPost({ title: p.title, excerpt: p.excerpt, content: p.content, coverUrl: p.coverUrl }); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="bg-navy text-white px-3 py-1.5 rounded-full">Edit</button>
                <a href={`/blog/${p.slug}`} className="border border-slate-300 text-slate-500 px-3 py-1.5 rounded-full">View</a>
                <button onClick={() => removePost(p.id)} className="text-red-400 px-1">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="space-y-6">
        <form onSubmit={saveQuote} className="bg-white rounded-2xl shadow-md p-6 space-y-3">
          <h3 className="font-black text-navy text-lg">⭐ Add testimony</h3>
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="Client name" value={quote.name} onChange={(e) => setQuote({ ...quote, name: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
            <input placeholder="Role / Company" value={quote.role} onChange={(e) => setQuote({ ...quote, role: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          </div>
          <textarea required rows={3} placeholder="What did they say?" value={quote.content} onChange={(e) => setQuote({ ...quote, content: e.target.value })}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold text-navy">Rating</label>
            <select value={quote.rating} onChange={(e) => setQuote({ ...quote, rating: Number(e.target.value) })}
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
              {[5, 4, 3].map((r) => <option key={r} value={r}>{"★".repeat(r)}</option>)}
            </select>
          </div>
          <button className="w-full bg-navy text-white font-bold py-3 rounded-full text-sm hover:bg-navy-light transition-colors">
            Add Testimony
          </button>
        </form>

        <div className="space-y-3">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl shadow-md p-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p className="text-accent text-sm">{"★".repeat(t.rating)}</p>
                  <p className="text-sm text-slate-600 italic mt-1">&ldquo;{t.content}&rdquo;</p>
                  <p className="text-xs font-bold text-navy mt-2">{t.name} <span className="text-slate-400 font-normal">· {t.role}</span></p>
                </div>
                <button onClick={() => removeQuote(t.id)} className="text-red-400 text-xs font-bold">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
