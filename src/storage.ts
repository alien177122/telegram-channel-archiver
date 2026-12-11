import { appendFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export interface ArchivedMessage {
  id: number;
  chatId: number;
  chatTitle?: string;
  fromId?: number;
  fromName?: string;
  date: number;
  text: string;
  mediaType?: string;
}

const DATA_DIR = process.env.DATA_DIR ?? "./data";
const FILE = join(DATA_DIR, "messages.jsonl");

function ensure(): void { if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true }); }

export function append(msg: ArchivedMessage): void {
  ensure();
  appendFileSync(FILE, JSON.stringify(msg) + "\n");
}

export function readAll(): ArchivedMessage[] {
  if (!existsSync(FILE)) return [];
  return readFileSync(FILE, "utf8").trim().split("\n").filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean) as ArchivedMessage[];
}

export function byChat(chatId?: number): ArchivedMessage[] {
  const all = readAll();
  return chatId ? all.filter(m => m.chatId === chatId) : all;
}