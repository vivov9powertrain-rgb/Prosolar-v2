![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Open Source](https://img.shields.io/badge/Open%20Source-Yes-green.svg)

![BYOK](https://img.shields.io/badge/BYOK-Supported-purple.svg)
![Secure](https://img.shields.io/badge/Secure-Yes-green.svg)

![Storage](https://img.shields.io/badge/Storage-Local-orange.svg)
![Deployed](https://img.shields.io/badge/Render-Deployed-blue.svg)   

# Prosolar-v2 — Minimalist Stateless Multi-Provider AI Chat
<img width="816" height="1056" alt="Solara — Multi-Provider AI Chat" src="https://github.com/user-attachments/assets/fd4b0080-ec44-42c6-94bf-deea5d9b7bd3" />
<img width="1857" height="955" alt="IMG_20261127_192252_500_2391255795762900878" src="https://github.com/user-attachments/assets/479d3e03-9fcb-4aa1-b8be-35c4aed868e9" />

try for yourself at (https://prosolar-v2.onrender.com/) 

note :its byok so u need ur own api keys , get a free one 

refer to (https://free-llm.com/free-api)

prosolar is a stateless, full-stack multi-provider AI chat platform engineered with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and an **Express** proxy server (`server.ts`). 

Prosolar requires **zero databases, zero server-side user tracking, and zero cloud storage accounts**. All personal configurations—API keys, custom endpoints, drag-and-drop model cascades, learned model reasoning capabilities, system prompts, theme styles, and session histories—are stored strictly within your browser's `localStorage`. (code is right here to check ✔️. 

the code has password auth removed for feasibility but u  can add it 
host it yourself on render.com  ( choose webservice) 

use copy Public repo ( https://github.com/vivov9powertrain-rgb/Prosolar-v2.git )

 npm install --legacy-peer-deps && npm run build
 
 npm run start
 
 NODE_ENV = production

<img width="1857" height="955" alt="IMG_20261127_192413_766_6555871900740437391" src="https://github.com/user-attachments/assets/1519b148-4fea-404e-a9b5-ad181922ffe6" />
<img width="1857" height="955" alt="IMG_20261127_192558_625_4314468277565324676" src="https://github.com/user-attachments/assets/d0134de8-e920-4960-8709-67b73eedff54" />
<img width="1857" height="955" alt="IMG_20261127_192344_377_1188265854381900770" src="https://github.com/user-attachments/assets/26d3bb09-cecf-4447-a2e4-3d48bb77479f" />
<img width="1857" height="955" alt="IMG_20261127_192704_466_603351729919068773" src="https://github.com/user-attachments/assets/6eb86051-2a83-4357-9af1-e193ba6e3f8b" />
<img width="1857" height="955" alt="IMG_20261127_192736_726_125349621984739548" src="https://github.com/user-attachments/assets/c17dd58e-b0e7-483a-acca-572fa1671660" />

---

## Table of Contents

1. [Architecture & Design Principles](#architecture--design-principles)
2. [Security & Access Control (Password Gate)](#security--access-control-password-gate)
3. [Multi-Provider Engine & Model Cascades](#multi-provider-engine--model-cascades)
4. [Audio-Only YouTube Understanding (Gemini)](#audio-only-youtube-understanding-gemini)
5. [Unified Thinking & Reasoning Engine](#unified-thinking--reasoning-engine)
6. [Interactive Canvas (HTML, SVG, React & Three.js Sandbox)](#interactive-canvas-html-svg-react--threejs-sandbox)
7. [Interactive Markdown, KaTeX & Code Execution](#interactive-markdown-katex--code-execution)
8. [Multimodal Files & 25 MB Upload Pipeline](#multimodal-files--25-mb-upload-pipeline)
9. [Web Search (Exa AI MCP & Tavily) & Native Gemini URL Context](#web-search-exa-ai-mcp--tavily--native-gemini-url-context)
10. [Long-Stream Resilience & Live Response Telemetry](#long-stream-resilience--live-response-telemetry)
11. [Text-to-Speech (Web Speech API)](#text-to-speech-web-speech-api)
12. [Client-Side State & Storage Schema](#client-side-state--storage-schema)
13. [Backend API Reference](#backend-api-reference)
14. [Getting Started & Local Development](#getting-started--local-development)
15. [Deployment](#deployment)

---

## Architecture & Design Principles

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Client Browser (React 19)                       │
│  - 100% LocalStorage State (Keys, Cascades, History, Appearance)       │
│  - Split-Screen Sandboxed Canvas + Marked + KaTeX + OneCompiler Modal  │
│  - Overlapping SSE Consumer, Live Telemetry & Web Speech Synthesizer   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                         HTTP / SSE / Multipart
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                  Stateless Express Proxy (server.ts)                   │
│  - prosolar Cookie Gate (prosolar_key HttpOnly authentication)         │
│  - Text-Only Catalog Filtering & Dynamic Capability Inspection         │
│  - Self-Healing Parameter Retries & Instant Error-Based Failover       │
│  - Long-Lived Stream Job Registry & Seamless Handoff at 250s           │
│  - Native YouTube Audio Layer & URL Context Grounding                  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
        ┌──────────────┬────────────┼─────────────┬─────────────┐
        ▼              ▼            ▼             ▼             ▼
  Gemini Studio       Groq      OpenRouter    NVIDIA NIM      Z.AI & Custom
  (@google/genai)   (OpenAI)     (OpenAI)      (OpenAI)     (OpenAI Slots)
```

- **Stateless Server Architecture**: The backend acts as a high-performance proxy and stream coordinator. It never logs prompts, never saves conversations, and requires no external database.
- **Client Sovereignty**: Your credentials, keys, preferences, and conversations never leave your device except as direct, transit-encrypted headers sent to the respective AI provider.
- **Fail-Soft Self-Healing**: Upstream API changes, unrecognized parameters, and experimental flags are automatically caught, repaired, or stripped on the fly.
- **Zero Lock-In**: Complete cascade configurations can be exported to and imported from portable JSON files at any time.

---

## Security & Access Control (Password Gate)

Prosolar includes an integrated **Password Gate** at the network middleware layer to safeguard instances deployed to public URLs or container runtimes:

- **Cookie-Based Session**: Successful authentication injects a secure, 7-day `prosolar_key` `HttpOnly` cookie with `SameSite=None; Secure; Partitioned` attributes (on HTTPS) or `SameSite=Lax` (on HTTP).
- **API Guarding**: Any `/api/*` request without a valid cookie instantly returns HTTP `401 Unauthorized` with `{ "requiresPassword": true }`.
- **Minimal Standalone Unlock UI**: Visitors without the cookie receive an inlined, lightweight authentication prompt with zero external asset dependencies.
- **Password Rotation**: Configurable directly in `server.ts` (`PW` and matching `KEY`).

---

## Multi-Provider Engine & Model Cascades

### Supported Providers

| Provider | Default Base URL | Wire Protocol | Distinctive Capabilities |
| :--- | :--- | :--- | :--- |
| **Gemini AI Studio** | `https://generativelanguage.googleapis.com` | `@google/genai` (v1beta) | Native multimodal inputs, YouTube audio layers, URL context grounding, thinking level control, auto-fallback to `/v1beta/openai` |
| **Groq** | `https://api.groq.com/openai/v1` | OpenAI Compatible | Ultra-low latency inference, LPU hardware acceleration, `max_completion_tokens` handling |
| **OpenRouter** | `https://openrouter.ai/api/v1` | OpenAI Compatible | Public catalog browsing without an API key, Cloudflare AI PDF parsing plugin, extensive open-source reasoning models |
| **NVIDIA NIM** | `https://integrate.api.nvidia.com/v1` | OpenAI Compatible | Public catalog discovery, high-throughput enterprise inference, adaptive `chat_template_kwargs` / `reasoning_effort` |
| **Z.AI** | `https://api.z.ai/api/paas/v4` | OpenAI Compatible | High-performance GLM models with custom thinking configurations |
| **Custom #1 & #2** | User-defined HTTP/HTTPS URL | OpenAI Compatible | Configurable slots for local or remote OpenAI-compatible gateways (e.g. Ollama `http://localhost:11434/v1`, LM Studio, vLLM, LiteLLM, or Arena `https://api.arena.ai/v1`); optional Bearer API key for local endpoints and cloud-metadata host blocking |

### Drag-Reorderable Cascades

Each provider features an independent model cascade managed in `CascadeEditor.tsx`:
- **Drag-and-Drop Reordering**: Powered by `motion/react` `Reorder.Group` for smooth visual rearrangement.
- **Top / End Insertion**: Add models directly to the top (priority) or bottom (fallback) of your list.
- **Live Catalog Discovery**: Search thousands of upstream models with real-time text-output filtering.
- **JSON Import / Export**: Back up and restore your exact cascades across browsers with animated celebration feedback.

### Strict Two-Tier Error Triage & Failover

When Prosolar executes a prompt, it applies intelligent error categorization:

1. **Immediate Failover (Zero Retries Wasted)**:
   - Triggered on: HTTP `401` (Unauthorized), `402` (Payment Required), `403` (Forbidden), `404` (Model Not Found), `429` (Rate Limited), `5xx` (Upstream Outage), quota exhaustion, or empty completion responses.
   - Action: Prosolar instantly emits a `fallback_notice` SSE event and transfers execution to the next model in the cascade with 0ms delay.
2. **Self-Healing In-Place Retries (HTTP 400 / 422)**:
   - Triggered on parameter rejections: unsupported `thinkingConfig`, disallowed `systemInstruction`, rejected tools, unrecognized `reasoning_effort`, or temperature conflicts.
   - Action: Prosolar automatically adjusts the parameters (e.g., stripping the thinking configuration, folding the system prompt into a user message, or stepping down video layers) and retries on the **same model** before attempting cascade failover.

---

## Server block — paste after `express.urlencoded(...)`, before `multer`

```ts
// ============================================================================
// 🔒 SOLARA PASSWORD GATE
// Visitors without the cookie get a tiny password page; correct password
// sets a 7-day HttpOnly cookie; /api/* without it gets 401 JSON.
// Change PW to rotate the password (change KEY too). No client code changes.
// ============================================================================
const PW = 'password';
const KEY = 'solara-9f4c2e77ab13'; // random cookie value, moves with PW

app.use((req, res, next) => {
  if (req.path === '/api/unlock' && req.method === 'POST') {
    const pw = String((req.body as any || {}).password || '').trim();
    if (pw === PW) {
      const forwardedProto = String(req.headers['x-forwarded-proto'] || '').toLowerCase();
      const isHttps = req.secure || forwardedProto.includes('https');
      const cookieAttrs = isHttps
        ? 'Path=/; Max-Age=604800; HttpOnly; SameSite=None; Secure; Partitioned'
        : 'Path=/; Max-Age=604800; HttpOnly; SameSite=Lax';
      res.setHeader('Set-Cookie', `solara_key=${KEY}; ${cookieAttrs}`);
      return res.json({ ok: true });
    }
    return res.status(401).json({ ok: false });
  }
  if (String(req.headers.cookie || '').includes('solara_key=' + KEY)) return next();
  if (req.path.startsWith('/api')) return res.status(401).json({ requiresPassword: true });
  res.status(401).type('html').send(`<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Locked</title>
<style>
  html,body{height:100%;margin:0}
  body{display:grid;place-items:center;background:#0b0b0d;color:#e8e8ea;
       font:15px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  form{display:flex;gap:10px}
  input,button{font:inherit;padding:12px 16px;border-radius:12px;
       border:1px solid #2a2a2e;background:#141417;color:inherit;outline:none}
  input:focus{border-color:#4a7dff}
  button{background:#4a7dff;border-color:#4a7dff;color:#fff;cursor:pointer}
  .err{min-height:1.1em;margin-top:14px;color:#ff6b6b;font-size:13px;text-align:center}
</style>
<form id="f">
  <input id="p" type="password" placeholder="Password"
         autocomplete="current-password" autofocus>
  <button>Unlock</button>
</form>
<div class="err" id="e"></div>
<script>
  const f=document.getElementById('f'),e=document.getElementById('e');
  f.addEventListener('submit',async ev=>{
    ev.preventDefault(); e.textContent='';
    const r=await fetch('/api/unlock',{method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({password:document.getElementById('p').value})});
    if(r.ok){location.reload();return}
    e.textContent='Wrong password';
    f.reset(); document.getElementById('p').focus();
  });
</script>`);
});
```

Placement reminder: **after** `express.json({ limit: '30mb' })` and `express.urlencoded(...)` (so `req.body` is parsed for `/api/unlock`), and **before** the `multer` config and all route definitions. It's independent of the timeout constants — no interaction with your 10/20/30-minute values.

## Client companion — the dead branch, for when you re-enable it

```ts
const res = await fetch(url, { /* ... */ });
if (res.status === 401) {
  const body = await res.json().catch(() => ({}));
  if (body?.requiresPassword) {
    // Non-API GET already serves the password page; just hit it.
    location.href = '/';
    return;
  }
  throw new Error('Unauthorized');
}
```

That's all — a full page reload renders the server-side password screen because any non-`/api` path is gated by the same middleware.

## Two things worth remembering

1. **Rotate `KEY` whenever you rotate `PW`.** The cookie value is compared verbatim — changing only `PW` leaves every existing 7-day cookie working. Generate a new one with `openssl rand -hex 6` and keep the `solara-` prefix for readability.
2. **`credentials` on cross-origin fetches.** On same-origin, the browser sends the cookie automatically. If you ever front the API from another origin, those `fetch` calls need `credentials: 'include'` — and your current `Access-Control-Allow-Origin: *` won't allow that combination; it would need to echo the origin plus `Access-Control-Allow-Credentials: true`. The `SameSite=None; Secure; Partitioned` branch above is what makes that scenario work when it does.
---
## Audio-Only YouTube Understanding (Gemini)

Prosolar includes specialized, cost-effective YouTube audio comprehension for Gemini models:

- **Audio Layer Isolation (`contentLayers: ['AUDIO']`)**:
  When a YouTube URL is provided in the prompt, Prosolar attaches the video part using `{ fileData: { fileUri }, videoMetadata: { contentLayers: ['AUDIO'] } }`.
- **Token Efficiency**:
  Extracting only the audio track consumes **~19,200 tokens** for a 10-minute video, compared to **~180,000 tokens** when sampling full video frames. This allows long videos to process comfortably within Free Tier Rate Limits (TPM).
- **Supported URL Formats**:
  Detects standard video links (`youtube.com/watch?v=...`), shortlinks (`youtu.be/...`), YouTube Shorts (`youtube.com/shorts/...`), and Live broadcasts (`youtube.com/live/...`).
- **Conflict Prevention**:
  YouTube URLs are automatically excluded from Google's `urlContext` grounding tool to prevent 400 parameter errors (since `urlContext` does not process YouTube media).
- **Latest-Turn Only**:
  Attachments are injected strictly for the latest user message, preventing prior turns from repeatedly consuming video quotas on follow-up questions.
- **Multi-Stage Self-Healing**:
  If a model or region rejects the audio content layer, Prosolar automatically steps down through `audio` → `low_res` → `plain` → `none` before failing over.

---

## Unified Thinking & Reasoning Engine

Prosolar features a unified client and server reasoning adapter (`src/lib/reasoning.ts`) supporting 9 distinct modes:

```
Default ──► None ──► Minimal ──► Low ──► Medium ──► High ──► XHigh ──► Max ──► On
```

### Protocol Translations

| Provider / Model Family | Wire Protocol Translation |
| :--- | :--- |
| **Gemini 3.x / 4.x / 5.x+** | Maps to `thinkingConfig.thinkingLevel` (`MINIMAL`, `LOW`, `MEDIUM`, `HIGH`, `XHIGH`). |
| **OpenAI / Groq / OpenRouter** | Maps to `reasoning_effort` (`low`, `medium`, `high`) or `max_completion_tokens`. |
| **DeepSeek (OpenRouter / Groq)** | Maps to `include_reasoning: true` or `chat_template_kwargs: { reasoning_effort: ... }`. |
| **NVIDIA NIM** | Dynamically adapts between `chat_template_kwargs` and native parameters based on model family. |
| **Z.AI (GLM)** | Translates to Z.AI custom thinking tokens and parameters. |

### Runtime Capability Learning

When a model successfully responds after a parameter adjustment (such as down-stepping thinking levels or folding system instructions), Prosolar emits a `learned_capability` SSE event. This learned behavior is stored in the browser's `model_capabilities` cache, ensuring subsequent requests execute with optimal configurations on the first attempt.

---

## Interactive Canvas (HTML, SVG, React & Three.js Sandbox)

Prosolar includes a Claude Artifacts / Gemini Canvas-style split-screen preview (`CanvasPanel.tsx`) for live 3D scenes, visualizations, and interactive web UIs:

- **Composer Canvas Mode Toggle**: Enabling **Canvas: ON** appends specialized Three.js (`three@0.170.0`) and standalone HTML instructions (procedural `<canvas>` textures, `RoomEnvironment` PBR reflections, `ACESFilmicToneMapping`, subtle `UnrealBloomPass`, pivot-based kinematics, and compact collapsible HUDs) to the system prompt.
- **Auto-Open & Per-Block Launch**: Automatically opens in split-screen when **Canvas Mode** is enabled and a generated `html`, `svg`, `jsx`, or `tsx` artifact (`> 120` chars) completes streaming, or on demand via the **Canvas** button on any compatible code block.
- **Strict Sandbox Isolation**: Executes previews in a sandboxed `<iframe>` **without `allow-same-origin`**, ensuring AI-generated scripts can never access `localStorage` API keys or parent application state.
- **React/TSX + Three.js Import Maps**: Compiles `jsx`/`tsx` blocks client-side via `@babel/standalone` with Tailwind CSS, `react@18.3.1`, `three@0.170.0`, and `lucide-react` mapped automatically.
- **Live Editing & "Fix with AI"**: Switch between **Preview** and **Code** views, refresh or fullscreen the preview, download the standalone source, and catch runtime errors, unhandled rejections, or `console.error` calls with a one-click **Fix with AI** action.

---

## Interactive Markdown, KaTeX & Code Execution

Rendered via `MarkdownRenderer.tsx` with high performance and zero external web fonts:

### Advanced KaTeX & Chemical Equations

- **Display & Inline Math**: Supports `$$...$$`, `\[...\]`, `\(...\)`, `$...$`, and fenced ````math` / ````latex` blocks.
- **Standard LaTeX Environments**: Accurately renders `align`, `matrix`, `pmatrix`, `bmatrix`, `vmatrix`, `cases`, `equation`, `split`, `eqnarray`, and `array`.
- **Chemistry (`mhchem`)**: Native chemical formula rendering via `\ce{...}` and physical units via `\pu{...}`.
- **Auto-Healing Parser**: Automatically recovers unclosed braces, repairs undefined control sequences (e.g., `\Take` → `\text{Take}`), auto-closes streaming unclosed `$$` delimiters, and separates formulas concatenated into English prose.
- **Reasoning Blocks**: Formats `<think>...</think>` tags into collapsible, DeepSeek-style reasoning callouts with animated pulsing indicators during active streaming.

### Code Block Actions

Every rendered code block features a dedicated header toolbar:

1. **Language Badge**: Displays the detected syntax tag.
2. **Download Code Button**:
   - Maps over 35 language identifiers (`python`, `typescript`, `tsx`, `javascript`, `jsx`, `html`, `css`, `sql`, `bash`, `rust`, `go`, `cpp`, `dockerfile`, etc.) to accurate file extensions.
   - Uses mobile-safe `Blob` downloads with automatic object URL revocation.
   - Provides temporary `Saved` checkmark feedback.
3. **Interactive Canvas & On-Demand Code Execution (OneCompiler Embed)**:
   - `html`, `svg`, `jsx`, and `tsx` blocks include a **Canvas** button to launch directly in Prosolar's split-screen sandboxed preview.
   - Available on 25+ runnable languages (`python`, `javascript`/`nodejs`, `typescript`, `react`, `html`, `c`, `cpp`, `java`, `csharp`, `go`, `rust`, `php`, `ruby`, `kotlin`, `swift`, `dart`, `bash`, `sqlite`, `mysql`, `postgresql`, `r`, `lua`, `perl`, `scala`, `haskell`, `elixir`, `julia`, `zig`).
   - Automatically differentiates browser JavaScript from Node.js (detects `require`, `module.exports`, `process.`, `'fs'`).
   - **Lazy-Mounted Modal**: Loads zero iframe resources until clicked, completely freeing system memory when closed.
   - **Two-Way Synchronization**: Automatically injects code using OneCompiler's `populateCode` postMessage protocol, schedules retries at 400ms and 900ms, and automatically issues `triggerRun`. Includes manual **Re-sync Code**, **Copy**, and **Close** controls.
4. **Local JSON Integrity Check**:
   - Fenced `json` and `jsonc` blocks render a fast **Check** button.
   - Evaluates `JSON.parse()` locally in 0ms, displaying key/item counts or exact line/character syntax error details in an inline pill.
5. **Copy Button**: Instant clipboard copy with confirmation state.

---

## Multimodal Files & 25 MB Upload Pipeline

Prosolar supports comprehensive multimodal input attachments:

- **Generous Limits**: Upload up to 12 files per message, up to **25 MB** each.
- **Flexible Ingestion**: Paste images from your clipboard, drag and drop files onto the chat interface, or use the file picker.
- **Automatic Storage Optimization**: To prevent browser `QUOTA_EXCEEDED_ERR` errors in `localStorage`, heavy binary attachments are retained during active session streaming but cleanly stripped when persisting session records.
- **Format Support**:
  - **Images**: PNG, JPEG, WEBP, GIF, SVG (sent as inline data or multimodal image parts).
  - **Text & Source Code**: Source code files, CSV, TSV, Markdown, JSON, YAML, XML, and logs are cleanly decoded and formatted into syntax-highlighted code fences.
  - **PDF Documents**: Routed through OpenRouter's Cloudflare AI file-parser plugin or provided natively to Gemini multimodal endpoints.
  - **ZIP Archives**: Automatically decompressed client-side via `JSZip` (`zipExtract.ts`), extracting nested files directly into the conversation.

---

## Web Search (Exa AI MCP & Tavily) & Native Gemini URL Context

Prosolar features a unified pre-search engine supporting two interchangeable search providers—**Exa AI MCP** and **Tavily**—with a one-click engine switcher right in the composer toolbar and zero external tool-calling loops.

### Supported Search Engines

| Engine | Protocol & Endpoint | API Key Requirement | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Exa AI MCP** | Model Context Protocol (`StreamableHTTPClientTransport`) via `https://mcp.exa.ai/mcp?tools=web_search_exa` | **Keyless by Default** (Optional custom key supported) | Semantic neural search, live webpage crawl (`livecrawl: fallback/preferred`), search types (`auto`, `fast`, `deep`), up to 20 results, cloud-safe IPv4 routing |
| **Tavily** | Direct HTTPS REST API via `https://api.tavily.com/search` | Required (`tvly-...`) | Trusted / blocked domain lists, search depths (`basic`, `advanced`, `fast`, `ultra-fast`), up to 10 results |

### Search Execution Strategies (Avoiding Double Model Usage)

You can configure search behavior per engine to optimize latency and token costs:

#### 1. "Always search (auto-fire)" (`strategy: 'always'`) — Single AI API Call
- **How it works**: Prosolar takes your input prompt and immediately queries the selected search engine (**Exa AI MCP** or **Tavily**) *before* contacting the AI model.
- **Single AI API Request**: Search results are collected, formatted into a clean grounding block (`[Web Search Results for "..." — cite inline as [1], [2] when used]`), and appended to the user message. Prosolar then makes **only a single request** to your AI model provider (`POST /api/chat/stream`).
- **Cost & Latency Benefit**: This completely avoids sending a preliminary "Should I search?" prompt to the LLM. There is **zero double model calling** and **zero extra LLM token usage**.

#### 2. "Let the model decide" (`strategy: 'model'`) — Conditional AI Intent Check
- **How it works**: When you submit a prompt, Prosolar first sends a tiny, non-streaming query-planning request to your active model (`POST /api/chat` with `thinkingLevel: 'none'`, `maxTokens: 500`) asking for strict JSON:
  ```json
  {"search": false}  // OR
  {"search": true, "query": "short standalone search query"}
  ```
- **If the model replies `{"search": false}`**: Prosolar skips web search completely and proceeds straight to answering the user prompt (1 model request total).
- **If the model replies `{"search": true, "query": "..."}`**: Prosolar searches Exa or Tavily using the model's refined query, attaches the search excerpts, and then sends the full prompt to the model (2 model requests total).
- **Custom Instructions**: Both engines allow custom search instructions (e.g. *"Only search for recent documentation or benchmarks"*) passed to guide the model's decision.

### Configurable Max Results & Token Budgeting

Both search engines enforce user-defined limits in the **Settings > Web Search** panel:
- **Max Search Results**:
  - Exa AI MCP: Configurable from **1 to 20** results (default: `5`).
  - Tavily: Configurable from **1 to 10** results (default: `4`).
- **Max Search Context Tokens (`300`–`25,000` tokens, default: `3000`)**:
  - Translates to a hard total character budget of approximately `maxTokens * 4` characters (e.g. `3,000 tokens ≈ 12,000 characters`).
  - Enforced dynamically using a **water-filling distribution algorithm** (`server.ts`): shorter snippets keep their full text without truncation, while any excess budget is fairly distributed across longer results so critical excerpts are never prematurely clipped.
- **Calls per Conversation Cap (`1`–`25`, default: `5`)**: Prevents runaway API usage in prolonged chat sessions.

### Exa AI MCP Architecture & Cloud Compatibility

- **Keyless Capability**: By default, Exa AI MCP operates keylessly through the official `web_search_exa` MCP tool. Users can optionally provide their own Exa API key in Settings if desired.
- **IPv4 Connection Forcing**: Many cloud container environments (including Cloud Run and various hosting providers) route outbound traffic over IPv6 subnets, which Exa's keyless tier rejects with HTTP 403. Prosolar's Express proxy automatically routes Exa MCP connections through an `undici` `Agent({ connect: { family: 4 } })` dispatcher, guaranteeing reliable IPv4 resolution on all hosts.
- **One-Click Composer Switcher**: A segmented control (`Exa MCP` / `Tavily`) is positioned right next to the `Web Search` toggle in the composer bar, letting you switch between engines in a single click without opening the Settings modal.

### Native Gemini URL Context

When interacting with Gemini models:
- If a user prompt contains a public HTTP/HTTPS link, Prosolar automatically attaches `{ tools: [{ urlContext: {} }] }` to allow Gemini to inspect the webpage directly.
- Private addresses (`localhost`, `127.0.0.1`, RFC 1918 subnets, `.local`, `.internal`) and YouTube URLs are automatically filtered out (YouTube is routed through Prosolar's audio-only multimodal pipeline instead).
- If a model rejects the tool parameter, Prosolar automatically strips the tool and retries in the same execution leg.

---

## Long-Stream Resilience & Live Response Telemetry

To prevent Cloud Run, reverse proxy, or mobile network disconnects from severing long-running reasoning sessions, Prosolar implements an **Overlapping SSE Resumption Protocol**:

```
Leg 1 (0s - 250s)   ═══════════════════════════════════════► [Handoff Event] ──► (Closed at 280s)
                                                                 │
                                                       (Overlapped Resume)
                                                                 ▼
Leg 2 (250s - 500s)                                    ═══════════════════════════► (Active...)
```

- **Global Adaptive Timeouts**:
  - **Initial / Idle Timeout (`600,000 ms` / 10 min)**: Time allowed before the model emits its first token.
  - **Active Stream Promotion (`1,200,000 ms` / 20 min)**: The deadline automatically promotes to 20 minutes as soon as the first thought or text token arrives.
- **Seamless Cloud Run Handoff**:
  - At 250s (`HANDOFF_LEG_MS`), `server.ts` emits a `handoff` event with the current `jobId` and `afterSeq`.
  - The client opens a secondary SSE stream to `/api/chat/resume?jobId=...&afterSeq=...` **before** the old connection terminates.
  - Buffered tokens are replayed with zero character loss, and the upstream LLM connection continues generating without interruption.
- **True Instant Abort**:
  - Pressing the **Stop** button triggers `POST /api/chat/abort`, immediately aborting the upstream HTTP connection via `AbortController` to prevent unnecessary token consumption.

### Live & Persisted Telemetry Bar

Every assistant response displays a compact telemetry row (live-ticking at `100ms` during streaming and persisted to `localStorage` on completion or stop):

- **TTFS (Time to First Stream)**: Measured from when `/api/chat/stream` starts (after any pre-search step) until the first `thought` or `chunk` event arrives, resetting automatically if a cascade fallback switches models.
- **Tokens In vs. Out**: Displays live `~chars/4` estimates while streaming and snaps to exact provider-reported counts on completion (`usageMetadata` on Gemini and `stream_options: { include_usage: true }` on OpenAI-compatible streams, with automatic self-healing if an endpoint rejects `stream_options`). Retains a `~` prefix only when a provider omits `usage` or generation
