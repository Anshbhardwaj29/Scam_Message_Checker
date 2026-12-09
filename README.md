# Scam Message Checker
AI tool that checks suspicious SMS/WhatsApp messages (text or screenshot) for scams, in Hindi + English.
Hybrid: regex rules + Google Gemini. Messages are not stored or logged on the server.

## Features (tabs)
- **Home**: overview, quick actions, daily safety tip
- **Message check**: paste text or upload a screenshot; rules + Gemini verdict, scam type, quick checks, read aloud, WhatsApp warning, recent checks
- **Digital Arrest**: "call is happening now" steps, live sign checker, scammer script, how the scam unfolds, myths vs facts
- **Fraud ho gaya? Help**: golden-hour checklist and complaint letter generator (cyber portal / bank / police), copy, download or print
- **Helplines**: 1930, 112, govt portals, bank and UPI-app numbers with tap-to-call and official-site links
- **Scam library**: 12 common scam types with examples, red flags and what to do
- **Quiz**: "Asli ya Nakli?" with 10 practice messages
- **About & privacy**

Helpline numbers are in `client/src/data/helplines.ts`. Re-verify them on official websites before release.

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
