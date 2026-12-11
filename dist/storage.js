import { appendFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const DATA_DIR = process.env.DATA_DIR ?? "./data";
const FILE = join(DATA_DIR, "messages.jsonl");
function ensure() { if (!existsSync(DATA_DIR))
    mkdirSync(DATA_DIR, { recursive: true }); }
export function append(msg) {
    ensure();
    appendFileSync(FILE, JSON.stringify(msg) + "\n");
}
export function readAll() {
    if (!existsSync(FILE))
        return [];
    return readFileSync(FILE, "utf8").trim().split("\n").filter(Boolean).map(l => { try {
        return JSON.parse(l);
    }
    catch {
        return null;
    } }).filter(Boolean);
}
export function byChat(chatId) {
    const all = readAll();
    return chatId ? all.filter(m => m.chatId === chatId) : all;
}
