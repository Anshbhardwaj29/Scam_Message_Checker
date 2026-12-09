# Scam Shield (Scam Message Checker)
AI tool that checks suspicious SMS/WhatsApp messages (text or screenshot) for scams, in English and Hindi.
Hybrid: regex rules + Google Gemini. Messages are not stored or logged on the server.

## Features (pages)
- **Home**: overview, animated scam-blocking scene, quick actions
- **Check a message**: paste text or upload a screenshot; rules + Gemini verdict, scam type, quick checks, read aloud, WhatsApp warning, recent checks
- **Digital Arrest**: "call is happening now" steps, live warning-sign checker, scammer script, how the scam unfolds, myths vs facts
- **Get help**: golden-hour checklist and complaint letter generator (cyber portal / bank / police), copy, download or print
- **Helplines**: 1930, 112, government portals, bank and UPI-app numbers with tap-to-call and official-site links
- **Scam library**: 12 common scam types with examples, red flags and what to do
- **Quiz**: "Real or Fake?" with 10 practice messages
- **About & privacy**

Helpline numbers are in `client/src/data/helplines.ts`. They were cross-checked against official websites in December 2026; re-verify before each release.

## How it works

### Checking a message
```mermaid
flowchart TD
    A([User pastes a message<br/>or uploads a screenshot]) --> B{Screenshot?}
    B -- Yes --> C[Browser resizes and compresses it<br/>PNG/JPG, max 4 MB]
    B -- No --> D[Send to POST /api/check]
    C --> D
    D --> E{Server validates input<br/>size, type, rate limit}
    E -- Invalid --> X[Return a clear error]
    E -- Valid --> F{Is there text?}
    F -- Yes --> G[Rule checks<br/>short links, .apk, http,<br/>fake bank domains,<br/>OTP/PIN requests, urgency words]
    G --> H[Extract links and phone numbers]
    H --> I[Build prompt with rule findings as hints]
    F -- No, image only --> I
    I --> J[Gemini reads the text and/or image<br/>returns strict JSON]
    J --> K{Gemini busy? 503}
    K -- Yes --> L[Retry up to 3 times] --> J
    K -- No --> M[Server cleans the answer<br/>and adds fixed helplines 1930 + cybercrime.gov.in]
    M --> N([Result card: verdict, scam type,<br/>red flags, what to do, quick checks,<br/>links marked Do not open])
    N --> O[Read aloud]
    N --> P[Warn family on WhatsApp]
    N --> Q[Save result only in this browser<br/>last 10 checks]
    N -- Scam or Suspicious --> R[Link to Get help page]
```

### From scam to recovery
```mermaid
flowchart LR
    S([Suspicious SMS, call<br/>or WhatsApp]) --> C1[Check a message]
    S --> DA[Digital Arrest page<br/>live call checker]
    C1 -- Safe --> OK([Relax, stay alert])
    C1 -- Scam --> W[Warn family]
    DA -- Signs match --> HU[Hang up, call 1930]
    W --> LOST{Lost money<br/>or shared OTP?}
    HU --> LOST
    LOST -- No --> REP[Report number on<br/>Sanchar Saathi]
    LOST -- Yes --> GH[Get help page:<br/>golden-hour checklist]
    GH --> L1[Call 1930 + bank]
    GH --> L2[Generate complaint letters<br/>portal, bank, police]
    L2 --> HL[Helplines page<br/>verified numbers]
```

Privacy at every step: the server never stores or logs message text or images, the complaint form never leaves the browser, and helpline numbers are fixed by the server, never chosen by the AI.

## Run
```
npm install --prefix server
npm install --prefix client
copy server\.env.example server\.env     # then put your GEMINI_API_KEY in server\.env
npm run dev:server     # terminal 1 -> http://localhost:3000
npm run dev:client     # terminal 2 -> http://localhost:5173 (proxies /api to the server)
```
Or `npm run build` then `npm start` and open http://localhost:3000 (server serves client/dist).

## Evaluate
With the server running: `npm run eval` (24 labelled messages, 4 s apart, ~2 minutes).
Set `EVAL_URL` to test another host.

## Deploy (Render, free)
1. Push this repo to GitHub (`server/.env` is git-ignored, so your key is never uploaded).
2. On https://render.com: **New → Blueprint**, pick the repo. It reads `render.yaml`.
3. When asked, paste your Gemini key into `GEMINI_API_KEY`. That is the only place the key lives.
4. Deploy. Your site is at `https://scam-shield-xxxx.onrender.com`. The free plan sleeps when idle, so the first visit can take about 50 seconds.

## Keeping secrets safe
- Never commit `server/.env`. Only `server/.env.example` (no real values) is in the repo.
- The Gemini key is used only by the server; it is never sent to the browser.
- In Google AI Studio, give the key a spending/quota limit. If a key is ever exposed, delete it and create a new one; deleting the file from git is not enough because history keeps it.
- GitHub: Settings → Code security → enable **Secret scanning** and **Push protection** (free for public repos).
