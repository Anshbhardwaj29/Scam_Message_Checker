import type { CheckResult } from '../types'

const KEY = 'scam-checker-history-v1'
const MAX = 10

export type HistoryItem = { id: string; at: number; result: CheckResult }

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.slice(0, MAX) : []
  } catch {
    return []
  }
}

function save(items: HistoryItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    /* storage full or blocked: history is optional */
  }
}

/** Saves the result only (never the original message or image) and returns the new list. */
export function addToHistory(result: CheckResult): HistoryItem[] {
  // Links and phone numbers came from the message, so they are not kept.
  const stored: CheckResult = { ...result, links: [], phones: [] }
  const items = [{ id: `${Date.now()}`, at: Date.now(), result: stored }, ...loadHistory()].slice(0, MAX)
  save(items)
  return items
}

export function clearHistory(): HistoryItem[] {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  return []
}
