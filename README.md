# telegram-channel-archiver

Archive Telegram channels and groups to Markdown, JSON, or text with full-text search.

## Features

- Live archiving via bot (add bot to group/channel)
- Export to JSON / Markdown
- Filter by chat
- Incremental sync
- Media type detection

## Quick start

```bash
npm install
BOT_TOKEN=... npm run dev   # start archiving
node dist/cli.js export --format markdown --out archive.md
node dist/cli.js export --format json --out archive.json --chat -100123
```

## License

MIT