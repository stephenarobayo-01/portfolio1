import { NextResponse } from "next/server";
import { db } from "@/db";
import { chatMessages, contacts } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(\+?\d[\d\s-]{8,14}\d)/;

function respond(msg: string): string {
  const m = msg.toLowerCase();

  if (/(price|pricing|cost|charge|rate|how much|budget)/.test(m)) {
    return "Great question! 💰 Pricing depends on scope:\n\n• Logo design — from ₦40,000\n• Full brand identity — from ₦120,000\n• Social media design pack — from ₦60,000/month\n• Flyers & posters — from ₦15,000\n\nEvery project gets a professional invoice and receipt. Want a tailored quote? Drop your email or head to the Hire Me page!";
  }
  if (/(service|what do you do|offer|design what)/.test(m)) {
    return "Stephen specialises in:\n\n🎨 Brand identity & logo design\n📱 Social media & digital graphics\n🖨️ Print — flyers, posters, packaging\n📖 Publication & layout design\n🖥️ UI mockups & pitch decks\n\nWhich one is your project about?";
  }
  if (/(time|timeline|how long|deadline|deliver|duration)/.test(m)) {
    return "⏱️ Typical timelines:\n\n• Logo: 3–5 days\n• Full branding: 1–2 weeks\n• Flyers/posters: 24–48 hours\n\nRush delivery is available too. When do you need yours?";
  }
  if (/(hire|work with|start|project|book)/.test(m)) {
    return "Love that! 🚀 The fastest way is the Hire Me page — fill the short brief and Stephen gets it instantly. Or email stephenarobayo01@gmail.com / call 0706 612 9764. Want to share your email here so he can reach out?";
  }
  if (/(masterclass|class|learn|course|teach|training)/.test(m)) {
    return "🎓 Stephen runs a Design Masterclass covering branding, colour theory, typography and real client workflows. Check the Masterclass page to reserve a seat — spots are limited!";
  }
  if (/(contact|email|phone|number|reach|whatsapp)/.test(m)) {
    return "📬 You can reach Stephen at:\n\n✉️ stephenarobayo01@gmail.com\n📞 0706 612 9764\n💬 WhatsApp: wa.me/2347066129764\n\nOr just leave your own email/number here and he'll follow up personally!";
  }
  if (/(portfolio|work|sample|project)/.test(m)) {
    return "You can browse Stephen's featured work on the Projects page — brand identities, posters, campaigns and more. Each project opens into a full showcase. 👀";
  }
  if (/(hi|hello|hey|good morning|good afternoon|good evening)/.test(m)) {
    return "Hello! 😊 Welcome to Stephen Arobayo's design studio. I can help with pricing, services, timelines or booking a project. What brings you here today?";
  }
  if (/(thank|thanks|great|awesome|nice)/.test(m)) {
    return "You're very welcome! 🧡 Anything else I can help with — pricing, timelines, or starting a project?";
  }
  return "Thanks for your message! 🙌 I can tell you about Stephen's services, pricing, timelines, or the masterclass. If you'd like a personal reply, leave your email or phone number and Stephen will follow up within 24 hours!";
}

export async function POST(req: Request) {
  const { message, sessionId } = await req.json();
  const text = String(message ?? "").slice(0, 1000);
  const sid = String(sessionId ?? "anon");

  let reply = respond(text);

  // Intelligent lead capture: detect emails / phone numbers and save contact automatically
  const email = text.match(EMAIL_RE)?.[0];
  const phone = text.match(PHONE_RE)?.[0];
  if (email || phone) {
    await db.insert(contacts).values({
      name: email ? email.split("@")[0] : "Chat visitor",
      email: email || "",
      phone: phone || "",
      source: "chat",
      status: "new",
      notes: `Captured from live chat: "${text}"`,
    });
    reply =
      "Perfect, I've saved your details! ✅ Stephen will reach out personally within 24 hours. Meanwhile, feel free to browse the Projects page or ask me anything else!";
  }

  await db.insert(chatMessages).values([
    { sessionId: sid, role: "user", content: text },
    { sessionId: sid, role: "bot", content: reply },
  ]);

  return NextResponse.json({ reply });
}
