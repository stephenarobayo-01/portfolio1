"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";

const categories = ["Branding", "Logo Design", "Social Media", "Print", "Publication", "UI Design", "Packaging"];

const empty = {
  title: "",
  category: "Branding",
  description: "",
  thumbnailUrl: "",
  projectUrl: "",
  clientName: "",
  clientEmail: "",
};

// Downscale uploaded images so thumbnails stay light
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1200 / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ProjectsTab({ projects, refresh }: { projects: Project[]; refresh: () => Promise<void> }) {
  const [form, setForm] = useState({ ...empty });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMsg("Processing image…");
    try {
      const dataUrl = await fileToDataUrl(file);
      set("thumbnailUrl", dataUrl);
      setMsg("✅ Thumbnail ready");
    } catch {
      setMsg("⚠️ Could not read that image");
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
    await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ ...empty });
    setEditingId(null);
    setSaving(false);
    setMsg("");
    await refresh();
  }

  async function toggleCompleted(p: Project) {
    await fetch(`/api/projects/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !p.completed }),
    });
    await refresh();
  }

  async function notifyClient(p: Project) {
    const subject = encodeURIComponent(`🎉 Your project "${p.title}" is complete!`);
    const body = encodeURIComponent(
      `Hi ${p.clientName || "there"},\n\nGreat news — your project "${p.title}" is officially complete and ready for delivery! 🎨\n\nI genuinely enjoyed bringing your vision to life, and I can't wait for you to see the final result. You can view it here: ${typeof window !== "undefined" ? window.location.origin : ""}/projects/${p.id}\n\nIf you'd like any final tweaks, just reply to this email. And if you love it, I'd be honoured if you shared a short testimonial!\n\nWarm regards,\nStephen Arobayo\n📞 0706 612 9764\n✉️ stephenarobayo01@gmail.com`
    );
    window.open(`mailto:${p.clientEmail}?subject=${subject}&body=${body}`);
    await fetch(`/api/projects/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientNotified: true, completed: true }),
    });
    await refresh();
  }

  async function remove(id: number) {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    await refresh();
  }

  function startEdit(p: Project) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      category: p.category,
      description: p.description,
      thumbnailUrl: p.thumbnailUrl,
      projectUrl: p.projectUrl,
      clientName: p.clientName,
      clientEmail: p.clientEmail,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="grid lg:grid-cols-[380px_1fr] gap-8 items-start">
      {/* Upload form */}
      <form onSubmit={save} className="bg-white rounded-2xl shadow-md p-6 space-y-4 sticky top-20">
        <h3 className="font-black text-navy text-lg">{editingId ? "✏️ Edit project" : "⬆️ Upload new project"}</h3>
        <input required placeholder="Project title" value={form.title} onChange={(e) => set("title", e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        <select value={form.category} onChange={(e) => set("category", e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-accent">
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <textarea rows={3} placeholder="Project description / case study" value={form.description}
          onChange={(e) => set("description", e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />

        <div>
          <label className="text-xs font-bold text-slate-500 uppercase">Thumbnail</label>
          <input type="file" accept="image/*" onChange={onFile}
            className="mt-1 w-full text-xs file:mr-3 file:bg-navy file:text-white file:border-0 file:px-4 file:py-2 file:rounded-full file:text-xs file:font-semibold" />
          <input placeholder="…or paste an image URL" value={form.thumbnailUrl.startsWith("data:") ? "" : form.thumbnailUrl}
            onChange={(e) => set("thumbnailUrl", e.target.value)}
            className="mt-2 w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          {form.thumbnailUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.thumbnailUrl} alt="preview" className="mt-2 h-24 rounded-lg object-cover w-full" />
          )}
          {msg && <p className="text-xs text-slate-500 mt-1">{msg}</p>}
        </div>

        <input placeholder="Full project display link (Behance, Drive…)" value={form.projectUrl}
          onChange={(e) => set("projectUrl", e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        <div className="grid grid-cols-2 gap-3">
          <input placeholder="Client name" value={form.clientName} onChange={(e) => set("clientName", e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
          <input placeholder="Client email" value={form.clientEmail} onChange={(e) => set("clientEmail", e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-accent" />
        </div>
        <div className="flex gap-2">
          <button disabled={saving} className="flex-1 bg-accent hover:bg-accent-yellow text-navy font-bold py-3 rounded-full text-sm transition-colors disabled:opacity-60">
            {saving ? "Saving…" : editingId ? "Update Project" : "Publish Project"}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ ...empty }); }}
              className="px-4 rounded-full border border-slate-300 text-sm text-slate-500">
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* List */}
      <div className="space-y-4">
        {projects.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl shadow-md p-4 flex gap-4 items-start card-lift">
            <div className="w-24 h-20 rounded-xl overflow-hidden bg-slate-200 shrink-0">
              {p.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.thumbnailUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full grid place-items-center text-2xl">🎨</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-navy">{p.title}</h4>
                <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{p.category}</span>
                {p.completed && <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">✓ completed</span>}
                {p.clientNotified && <span className="text-[10px] font-bold bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full">📨 client notified</span>}
              </div>
              {p.clientName && <p className="text-xs text-slate-400 mt-0.5">Client: {p.clientName} {p.clientEmail && `· ${p.clientEmail}`}</p>}
              <div className="flex gap-2 mt-2.5 flex-wrap text-xs font-semibold">
                <button onClick={() => toggleCompleted(p)} className={`px-3 py-1.5 rounded-full ${p.completed ? "bg-slate-100 text-slate-500" : "bg-emerald-500 text-white"}`}>
                  {p.completed ? "Mark in-progress" : "✓ Mark completed"}
                </button>
                {p.completed && p.clientEmail && !p.clientNotified && (
                  <button onClick={() => notifyClient(p)} className="bg-accent text-navy px-3 py-1.5 rounded-full anim-glow">
                    🔔 Notify client it&apos;s done
                  </button>
                )}
                <button onClick={() => startEdit(p)} className="bg-navy text-white px-3 py-1.5 rounded-full">Edit</button>
                <a href={`/projects/${p.id}`} className="border border-slate-300 text-slate-600 px-3 py-1.5 rounded-full">View</a>
                <button onClick={() => remove(p.id)} className="text-red-500 px-2">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-slate-400 text-center py-10">No projects yet — upload your first one!</p>}
      </div>
    </div>
  );
}
