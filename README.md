# AutomateTik

Automated TikTok content publishing and AI Studio video workflow tool with a local Python HTTP server and desktop launcher.

## Features

- **Local Automation Server:** Python `ThreadingHTTPServer` backend (`ai_studio_server.py` / `desktop_app.py`) serving the local web UI and automation APIs.
- **Browser Extension Integration:** Companion Chrome extensions (`ai_studio_extension_main`, `ai_studio_extension_tiktok`) for AI Studio and TikTok upload workflows.
- **Queue & Post Tracking:** Tracks queued, posted, and failed uploads with thumbnail generation and caption management.

## Tech Stack

- **Backend:** Python 3
- **Extensions:** Chrome Manifest V3 (JavaScript)
- **Storage:** SQLite (`autopost.db`, local runtime)

## Getting Started

```bash
# Configure config.json / environment variables as needed
python desktop_app.py
```

Or run the local server directly:

```bash
python ai_studio_server.py
```
