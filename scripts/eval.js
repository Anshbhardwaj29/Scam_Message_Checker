// Usage: npm run eval   (server must be running; set EVAL_URL to override http://localhost:3000)
import { readFile } from 'node:fs/promises'

const BASE = process.env.EVAL_URL || 'http://localhost:3000'
const DELAY_MS = 4000
const LABELS = ['Scam', 'Suspicious', 'Safe']
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const file = new URL('../data/test-messages.json', import.meta.url)
const messages = JSON.parse(await readFile(file, 'utf8'))

async function check(text) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(`${BASE}/api/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, language: 'en' }),
    })
    if (res.status === 429 && attempt === 0) {
      await sleep(15000) // rate limited: wait once and retry
      continue
    }
    const body = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`)
    return body
  }
}

const matrix = Object.fromEntries(LABELS.map((a) => [a, Object.fromEntries([...LABELS, 'Error'].map((p) => [p, 0]))]))
const wrong = []
let correct = 0

for (const [i, m] of messages.entries()) {
  let predicted
  let info = ''
  try {
    const r = await check(m.text)
    predicted = r.verdict
    info = `${r.scam_type}, ${r.confidence}%`
  } catch (err) {
    predicted = 'Error'
    info = err.message
  }
  matrix[m.label][predicted] = (matrix[m.label][predicted] ?? 0) + 1
  const ok = predicted === m.label
  if (ok) correct++
  else wrong.push({ ...m, predicted, info })
  console.log(`${String(i + 1).padStart(2)}/${messages.length} [${ok ? 'OK ' : 'BAD'}] expected=${m.label} got=${predicted} (${info})`)
  if (i < messages.length - 1) await sleep(DELAY_MS)
}

console.log(`\nAccuracy: ${correct}/${messages.length} = ${((correct / messages.length) * 100).toFixed(1)}%`)
console.log('\nConfusion (rows = expected, columns = predicted):')
console.table(matrix)

if (wrong.length) {
  console.log('Wrong cases:')
  for (const w of wrong) {
    console.log(`- #${w.id} [${w.lang}] expected ${w.label}, got ${w.predicted} (${w.info})\n    ${w.text.slice(0, 140)}`)
  }
} else {
  console.log('No wrong cases.')
}
