export type Verdict = 'Scam' | 'Suspicious' | 'Safe'
export type Language = 'en' | 'hi'

export type CheckResult = {
  verdict: Verdict
  confidence: number
  scam_type: string
  summary: string
  red_flags: string[]
  what_to_do: string[]
  report_to: string[]
  quick_checks: { label: string; found: boolean }[]
  links: string[]
  phones: string[]
}

export type ImagePayload = { mimeType: 'image/jpeg'; data: string }
