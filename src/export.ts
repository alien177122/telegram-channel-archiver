import type { ArchivedMessage } from "./storage.js";

export function toJSON(msgs: ArchivedMessage[]): string {
  return JSON.stringify(msgs, null, 2);
}

export function toMarkdown(msgs: ArchivedMessage[]): string {
  const byDay = new Map<string, ArchivedMessage[]>();
  for (const m of msgs) {
    const day = new Date(m.date * 1000).toISOString().slice(0, 10);
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day)!.push(m);
  }
  let out = "";
  for (const [day, list] of [...byDay.entries()].sort()) {
    out += `# ${day}\n\n`;
    for (const m of list) {
      const time = new Date(m.date * 1000).toISOString().slice(11, 19);
      const who = m.fromName ?? m.fromId ?? "unknown";
      out += `**[${time}] ${who}**: ${m.text || "(media)"}\n\n`;
    }
  }
  return out;
}