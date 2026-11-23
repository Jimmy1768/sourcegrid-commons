# Tool registry — the commons' index of every tool, built or not

A tool is something a model calls: a program it invokes for work its own
reasoning alone cannot carry out, beside Recipes, finished code a builder
reads, and Skills, how a role does its work. Each entry here is a document
and never the tool's code. What a tool may reach is held by the kernel, not
by this file. MCP is one way a tool arrives, not the category: a tool named
here may arrive by an MCP server, a CLI, or both. The first entry is REA,
entered on the Director's word of 2026-10-23. Status is `entered` (its document is at `tools/<id>/README.md`) or `—` (a row only, no document yet).

| tool | arrives by | licence | status | source | what it is |
| --- | --- | --- | --- | --- | --- |
| rea | MCP server and CLI | MIT | entered | morluto/rea | routes a target to the right reverse-engineering tool and returns evidence with its limits. |
| browser-worker | browser service (Playwright) | MIT | — | CopilotKit/openmuse apps/worker (alpha) | a browser that keeps a Chromium profile per person and hands control to the person on takeover; which sites, which profile and the takeover are held by the kernel |
| agent-computer | Linux container | MIT | — | CopilotKit/openmuse apps/computer (alpha) | a nonroot workspace kept between runs, with no host mounts, no credentials, no network from its terminal and a thirty-second limit per command |
| xerj | MCP server (stdio) and REST API | Apache-2.0 | entered | xerj-org/xerj | searches the person's files on their own machine (code by symbol, documents, logs, mail), so a role reads results, not whole files |
| comfyui | HTTP API of a separate local program | GPL-3.0 | entered | Comfy-Org/ComfyUI | runs image and video models from a node-graph workflow, reading local model weights and input media and writing its output to a folder you name, all on the machine; called as a separate program because of its licence, never copied in |
| openjutsu | Next.js app over a ComfyUI workflow | MIT | entered | D3voz/openjutsu | swaps a character in a video, keeping the camera, cuts, motion and soundtrack, on the person's own GPU with open-weight models; needs ComfyUI |
| postiz | self-hosted service over its HTTP API | AGPL-3.0 | entered | gitroomhq/postiz | schedules and publishes posts to the accounts a person connects through each platform's own official login, and reads back their analytics, reaching only those accounts and never scraping; called as a separate service because of its licence, never copied in |
| whisperx | CLI of a separate local program | BSD-2-Clause | entered | m-bain/whisperX | transcribes speech locally, with a timestamp for each word, and tells speakers apart; reads an audio or video file the person supplied and writes its output on the machine, its diarization model fetched once with a Hugging Face token and offline after that |
| piper | CLI of a separate local program | GPL-3.0-or-later | entered | OHF-Voice/piper1-gpl | turns text into speech locally for narration; the maintained home of rhasspy/piper, called as a separate program because of its licence, never copied in |
| real-esrgan | CLI of a separate local program | BSD-3-Clause | entered | xinntao/Real-ESRGAN | upscales images and video locally, on the machine |
| kronos | Python library, its weights from Hugging Face | MIT | entered | shiyu-coder/Kronos | samples possible future price paths from a ticker's recent candles; reads candle data the person supplied or a market-data source they name; places no order and gives no advice, only returns sampled paths |
| ffmpeg-skill | MCP server and CLI | MIT | entered | kajisho5/ffmpeg-skill | 42 local FFmpeg tools behind a machine-readable contract: probes a file, cuts it by segments, adds captions, reframes to an aspect and duration, sets loudness, exports for each platform, checks a finished file against a platform's rules and makes a contact sheet; reads the video and audio the person supplied and writes to a folder they name, all on the machine |
| pdftotext | CLI of a separate local program | GPL-2.0-or-later | entered | poppler (gitlab.freedesktop.org/poppler/poppler) | turns a PDF the Mandate names into text, page by page, keeping its layout when asked; with pdfinfo and pdffonts it says when a PDF is encrypted or has no text layer, rather than returning empty text; called as a separate program because of its licence, never copied in |
| impeccable-detect | CLI (npx) | Apache-2.0 | — | pbakaus/impeccable | checks a front end's files, or a page rendered in a local Chrome or Edge, against 62 deterministic design-fault rules, with no model and no key; run with DO_NOT_TRACK set so it sends no usage pings |
| modern-web-guidance | CLI (npx), Node 22 | Apache-2.0 | — | GoogleChrome/modern-web-guidance-src | searches and retrieves guides on modern web features with their browser support, and scans a codebase for legacy patterns; kept by the Chrome, Edge, Firefox and MDN teams |
| firecrawl-local | CLI, local HTTP API on port 3002 and MCP server, of a separate local program | AGPL-3.0 | — | firecrawl/firecrawl apps/local | turns a public web page into clean markdown, and crawls or maps a site, on the person's own machine, with no key; run with FIRECRAWL_CLOUD=off so no page or search goes to Firecrawl's paid cloud; called as a separate program because of its licence, never copied in |
| maxun | self-hosted service over its HTTP API | AGPL-3.0 | — | getmaxun/maxun | watches a public web page over time and reports when it changes, such as a competitor's pricing page, without proxies; called as a separate service because of its licence, never copied in |
