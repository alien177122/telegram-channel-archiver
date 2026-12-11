import { writeFileSync } from "node:fs";
import { byChat } from "./storage.js";
import { toJSON, toMarkdown } from "./export.js";
const args = process.argv.slice(2);
const cmd = args[0];
if (cmd === "export") {
    let format = "json";
    let out = "export.json";
    let chatId;
    for (let i = 1; i < args.length; i++) {
        if (args[i] === "--format")
            format = args[++i];
        else if (args[i] === "--out")
            out = args[++i];
        else if (args[i] === "--chat")
            chatId = Number(args[++i]);
    }
    const msgs = byChat(chatId);
    const content = format === "markdown" ? toMarkdown(msgs) : toJSON(msgs);
    writeFileSync(out, content);
    console.log(`Exported ${msgs.length} messages to ${out}`);
}
else if (cmd === "start" || !cmd) {
    // start bot
    import("./bot.js");
}
else {
    console.log("Usage: tg-archive start | export [--format json|markdown] [--out file] [--chat id]");
}
