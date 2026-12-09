// Rule-based checks that run BEFORE the AI call. Pure functions, no I/O, no logging.

const SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'cutt.ly', 'rb.gy', 'shorturl.at',
  'tiny.cc', 'ow.ly', 'buff.ly', 'rebrand.ly', 'bit.do', 'v.gd', 'shorte.st',
]

// Domains we treat as official (exact match or subdomain of these).
const OFFICIAL_DOMAINS = [
  'sbi.co.in', 'onlinesbi.sbi', 'sbi.bank.in', 'hdfcbank.com', 'hdfcbank.net', 'icicibank.com',
  'axisbank.com', 'kotak.com', 'pnbindia.in', 'bankofbaroda.in', 'npci.org.in',
  'cybercrime.gov.in', 'gov.in', 'nic.in', 'irctc.co.in', 'indiapost.gov.in',
  'google.com', 'amazon.in', 'amazon.com', 'flipkart.com', 'whatsapp.com', 'wa.me',
  // RBI-mandated exclusive domain for Indian banks (e.g. sbi.bank.in, hdfc.bank.in)
  'bank.in',
]

const SUSPICIOUS_DOMAIN_WORDS = ['kyc', 'sbi', 'hdfc', 'update', 'verify']

const TLDS =
  'com|in|net|org|co|info|xyz|top|club|online|site|live|link|click|app|apk|me|io|ly|gl|is|cc|gg|vip|shop|store|icu|work|bank|sbi'

const URL_RE = new RegExp(
  String.raw`(?:https?:\/\/|www\.)[^\s<>"'()\[\]]+|\b(?:[a-z0-9-]+\.)+(?:${TLDS})(?:\/[^\s<>"'()\[\]]*)?(?![a-z0-9@-])`,
  'gi',
)
const PHONE_RE = /(?<![\d])(?:(?:\+|00)?91[\s-]?)?[6-9]\d(?:[\s-]?\d){8}(?![\d])/g
const TRAILING_PUNCT = /[.,;:!?]+$/

function hostOf(url) {
  const withProto = /^https?:\/\//i.test(url) ? url : `http://${url}`
  try {
    return new URL(withProto).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return ''
  }
}

function isOfficial(host) {
  return OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))
}

export function extractLinks(text) {
  const found = new Set()
  for (const m of text.matchAll(URL_RE)) {
    const url = m[0].replace(TRAILING_PUNCT, '')
    if (hostOf(url)) found.add(url)
  }
  return [...found].slice(0, 10)
}

export function extractPhones(text) {
  const found = new Set()
  for (const m of text.matchAll(PHONE_RE)) {
    const digits = m[0].replace(/\D/g, '').slice(-10)
    found.add(digits)
  }
  return [...found].slice(0, 10)
}

const ASK_VERBS =
  String.raw`(?:share|send|give|tell|provide|reply|enter|type|bhej\w*|bata\w*|batao|dena|de\s*do|daal\w*|dalo|confirm|verify)`
const SECRET = String.raw`(?:otp|pin|cvv|upi\s*pin|atm\s*pin)`
const ASK_FORWARD = new RegExp(String.raw`\b${ASK_VERBS}\b[^.\n]{0,40}\b${SECRET}\b`, 'i')
const ASK_REVERSE = new RegExp(String.raw`\b${SECRET}\b[^.\n]{0,30}\b${ASK_VERBS}\b`, 'i')
const NEGATION = /\b(do\s*not|don'?t|never|mat|nahi|nahin|na)\b|कभी\s*न|मत|न\s*करें/i

function asksForSecret(text) {
  // A match counts only if no negation ("do not", "never", "mat") sits in it or just before it.
  for (const re of [ASK_FORWARD, ASK_REVERSE]) {
    const g = new RegExp(re.source, 'gi')
    for (const m of text.matchAll(g)) {
      const context = text.slice(Math.max(0, m.index - 25), m.index + m[0].length)
      if (!NEGATION.test(context)) return true
    }
  }
  return false
}

const URGENCY_RE =
  /\b(turant|turat|immediately|urgent(?:ly)?|abhi|jaldi|within\s+\d+\s*(?:hours?|hrs?|minutes?|mins?)|\d+\s*(?:hours?|hrs?|ghante)|blocked?|suspended|expire[sd]?|last\s+warning|today\s+only)\b|तुरंत|अभी|जल्दी|ब्लॉक|24\s*घंटे/i

export function runQuickChecks(text) {
  const links = extractLinks(text)
  const phones = extractPhones(text)
  const hosts = links.map(hostOf).filter(Boolean)

  const shortened = hosts.some((h) => SHORTENERS.includes(h))
  const apk = links.some((l) => /\.apk(?:[?#]|$)/i.test(l))
  const insecure = links.some((l) => /^http:\/\//i.test(l))
  const fakeDomain = hosts.some(
    (h) => !isOfficial(h) && SUSPICIOUS_DOMAIN_WORDS.some((w) => h.includes(w)),
  )

  const quick_checks = [
    { label: 'Shortened link (bit.ly, tinyurl, etc.)', found: shortened },
    { label: 'Link downloads an .apk app file', found: apk },
    { label: 'Link uses http, not https', found: insecure },
    { label: 'Bank/KYC-style word in an unofficial domain', found: fakeDomain },
    { label: 'Asks you to share OTP / PIN / CVV', found: asksForSecret(text) },
    { label: 'Urgency or threat words (turant, 24 hours, blocked)', found: URGENCY_RE.test(text) },
  ]
  return { quick_checks, links, phones }
}
