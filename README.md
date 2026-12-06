# Daily Log Community

A local-first community edition of Daily Log, a personal activity journal. Track activities, categories, durations, moods, notes, tags, history and daily streaks.

## Run locally

Serve this directory with a local static server, for example `python3 -m http.server 8000`, then open http://localhost:8000. No account, API key, database, dependencies or external service is required.

## Privacy

This edition deliberately excludes the original private project's cloud account and friend discovery features. Entries live in browser local storage, not a server. Local storage is not encrypted and is accessible to anyone with access to the browser profile. Do not use on shared devices for private information. Clear history in the app to delete its locally stored entries. Static assets are served by your chosen host, which may keep ordinary access logs.

## Development

Run `npm test` with Node.js 22 or newer. Tests cover entry validation and daily summaries. Contributions welcome; please use synthetic data in examples and bug reports.

MIT licensed. Original private repository and infrastructure are not included.
