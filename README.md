# telegram-channel-archiver

Archive Telegram channels and groups to Markdown, JSON, or SQLite with full-text search.

## Features

- Export messages, media, reactions
- Incremental sync
- Full-text search (SQLite FTS5)
- Export to Markdown (one file per day/month)
- Media download

## Quick start

```bash
npm install
npx tg-archive --channel @durov --out ./archive
```

## License

MIT