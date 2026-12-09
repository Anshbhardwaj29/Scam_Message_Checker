import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { runQuickChecks } from './checks.js'
import { analyse, UpstreamError } from './gemini.js'

// Load server/.env no matter which folder the server is started from. On hosting, real env vars win.
dotenv.config({ path: fileURLToPath(new URL('.env', import.meta.url)), quiet: true })

const app = express()
const port = Number(process.env.PORT) || 3000

const MAX_TEXT_CHARS = 5000
const MAX_IMAGE_BYTES = 4 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg']

// Fixed by the server on purpose: the AI must never decide where to send victims.
const REPORT_TO = [
  'Cyber Crime Helpline: call 1930',
  'Report online: cybercrime.gov.in',
  'Tell your bank immediately if you shared OTP/PIN or paid money',
]

app.disable('x-powered-by')
// Behind a hosting proxy (Render, Railway…): use the real client IP for rate limiting.
app.set('trust proxy', 1)

// In production the site and API share one origin, so CORS stays off.
// Set ALLOWED_ORIGIN only if the frontend is hosted on a different domain.
if (process.env.ALLOWED_ORIGIN) app.use(cors({ origin: process.env.ALLOWED_ORIGIN.split(',') }))
else if (process.env.NODE_ENV !== 'production') app.use(cors())

// Basic security headers.
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  next()
})
// ~4 MB image becomes ~5.4 MB of base64, plus JSON overhead.
app.use(express.json({ limit: '6mb' }))

// Tiny in-memory rate limit per IP (no message data is kept).
const hits = new Map()
function rateLimit(req, res, next) {
  const now = Date.now()
  const ip = req.ip
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000)
  if (recent.length >= 15) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' })
  }
  recent.push(now)
  hits.set(ip, recent)
  next()
}
setInterval(() => {
  const now = Date.now()
  for (const [ip, ts] of hits) if (ts.every((t) => now - t >= 60_000)) hits.delete(ip)
}, 60_000).unref()

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

function validateImage(image) {
  if (image == null) return { ok: true, image: null }
  if (typeof image !== 'object') return { ok: false, error: 'Invalid image.' }
  const { mimeType, data } = image
  if (!ALLOWED_IMAGE_TYPES.includes(mimeType)) {
    return { ok: false, error: 'Image must be PNG or JPG.' }
  }
  if (typeof data !== 'string' || data.length === 0 || !/^[A-Za-z0-9+/]+=*$/.test(data)) {
    return { ok: false, error: 'Invalid image data.' }
  }
  const bytes = Math.floor((data.length * 3) / 4)
  if (bytes > MAX_IMAGE_BYTES) return { ok: false, error: 'Image is larger than 4 MB.' }
  return { ok: true, image: { mimeType, data } }
}

app.post('/api/check', rateLimit, async (req, res) => {
  const body = req.body ?? {}
  const text = typeof body.message === 'string' ? body.message.trim() : ''
  const language = body.language === 'hi' ? 'hi' : 'en'

  if (text.length > MAX_TEXT_CHARS) {
    return res.status(400).json({ error: `Message is too long (max ${MAX_TEXT_CHARS} characters).` })
  }
  const img = validateImage(body.image)
  if (!img.ok) return res.status(400).json({ error: img.error })
  if (!text && !img.image) {
    return res.status(400).json({ error: 'Paste a message or upload a screenshot.' })
  }

  // Rules only run on typed text; for screenshots Gemini reads the image itself.
  const quick = text ? runQuickChecks(text) : null

  try {
    const ai = await analyse({ text, image: img.image, language, quick })
    res.json({
      ...ai,
      report_to: REPORT_TO,
      quick_checks: quick?.quick_checks ?? [],
      links: quick?.links ?? [],
      phones: quick?.phones ?? [],
    })
  } catch (err) {
    // Log only a status code, never the message, image or upstream body.
    const status = err instanceof UpstreamError ? err.status : 'unexpected'
    console.error(`check failed: ${status}`)
    if (status === 'no-key') {
      return res.status(500).json({ error: 'Server is missing GEMINI_API_KEY. See server/.env.example.' })
    }
    if (status === 429) {
      return res.status(429).json({ error: 'The AI is busy right now. Please try again in a minute.' })
    }
    res.status(502).json({ error: 'Could not analyse this message. Please try again.' })
  }
})

// Body-parser errors (bad JSON / too large). Don't echo or log the body.
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request too large (images must be under 4 MB).' })
  }
  res.status(400).json({ error: 'Bad request.' })
})

// Optional: serve the built client (npm run build) from the same server.
const dist = fileURLToPath(new URL('../client/dist', import.meta.url))
if (existsSync(dist)) app.use(express.static(dist))

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
