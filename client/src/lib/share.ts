import type { CheckResult } from '../types'

export function whatsappShareUrl(r: CheckResult): string {
  const type = r.scam_type && r.scam_type !== 'None' ? ` (${r.scam_type})` : ''
  const flags = r.red_flags.slice(0, 2).map((f, i) => `${i + 1}. ${f}`).join('\n')
  const text = [
    `⚠️ Scam alert! I received a message that was flagged as ${r.verdict}${type}.`,
    flags && `Red flags:\n${flags}`,
    'Do not click any links and never share your OTP or PIN.',
    'Cyber fraud helpline: 1930 (cybercrime.gov.in)',
  ]
    .filter(Boolean)
    .join('\n\n')
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

export function speak(text: string, lang: 'hi-IN' | 'en-IN', onEnd: () => void) {
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang)
  if (voice) u.voice = voice
  u.onend = onEnd
  u.onerror = onEnd
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if (speechSupported) window.speechSynthesis.cancel()
}
