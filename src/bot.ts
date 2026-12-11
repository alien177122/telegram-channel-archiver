import { append } from "./storage.js";

const TOKEN = process.env.BOT_TOKEN;
if (!TOKEN) { console.error("BOT_TOKEN required"); process.exit(1); }

const API = `https://api.telegram.org/bot${TOKEN}`;

async function api(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
  const res = await fetch(`${API}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(params) });
  const json = await res.json() as { ok: boolean; result?: unknown; description?: string };
  if (!json.ok) throw new Error(json.description ?? "API error");
  return json.result;
}

let offset = 0;
async function poll(): Promise<void> {
  while (true) {
    try {
      const updates = await api("getUpdates", { offset, timeout: 25 }) as { update_id: number; message?: { message_id: number; date: number; chat: { id: number; title?: string }; from?: { id: number; first_name: string; username?: string }; text?: string; photo?: unknown[]; document?: unknown; video?: unknown; audio?: unknown; sticker?: unknown } }[];
      for (const u of updates) {
        offset = u.update_id + 1;
        const m = u.message;
        if (!m) continue;
        const mediaType = m.photo ? "photo" : m.document ? "document" : m.video ? "video" : m.audio ? "audio" : m.sticker ? "sticker" : undefined;
        append({
          id: m.message_id,
          chatId: m.chat.id,
          chatTitle: m.chat.title,
          fromId: m.from?.id,
          fromName: m.from ? `${m.from.first_name}${m.from.username ? " @" + m.from.username : ""}` : undefined,
          date: m.date,
          text: m.text ?? "",
          mediaType,
        });
        console.log(`[${m.chat.title ?? m.chat.id}] ${m.from?.first_name ?? "?"}: ${(m.text ?? mediaType ?? "").slice(0, 60)}`);
      }
    } catch (e) {
      console.error("Poll error:", e instanceof Error ? e.message : e);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
}

console.log("Archiver bot started. Add the bot to a group/channel and send messages.");
poll();