"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "bot"; content: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      content:
        "Hi there! 👋 I'm Stephen's AI design assistant. Ask me about services, pricing, timelines — or how to hire Stephen!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).slice(2));
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  async function send() {
    const text = input.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "bot", content: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "bot", content: "Hmm, I lost connection. Please email stephenarobayo01@gmail.com!" },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="no-print fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-accent text-navy text-2xl shadow-xl anim-glow hover:scale-110 transition-transform grid place-items-center"
        aria-label="Live chat"
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="no-print fixed bottom-24 right-5 z-50 w-[92vw] max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden anim-fade-up border border-slate-200">
          <div className="bg-navy p-4 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-accent grid place-items-center text-navy font-black">SA</span>
            <div>
              <p className="text-white font-semibold text-sm">Stephen&apos;s AI Assistant</p>
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block animate-pulse" /> Online — instant replies
              </p>
            </div>
          </div>
          <div className="h-80 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-navy text-white rounded-br-sm"
                      : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 px-4 py-2 rounded-2xl text-sm text-slate-400">
                  typing<span className="animate-pulse">...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="p-3 border-t border-slate-200 flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about pricing, services…"
              className="flex-1 border border-slate-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-accent"
            />
            <button
              onClick={send}
              className="bg-accent text-navy font-bold px-4 rounded-full hover:bg-accent-yellow transition-colors"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
