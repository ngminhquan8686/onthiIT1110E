export const PREFIX = 'it1110e:v1:'

function ls(): Storage | null {
  try {
    return (globalThis as { localStorage?: Storage }).localStorage ?? null
  } catch {
    return null
  }
}

export function readJSON<T>(key: string, fallback: T, validate: (v: unknown) => v is T): T {
  try {
    const raw = ls()?.getItem(PREFIX + key)
    if (raw == null) return fallback
    const v: unknown = JSON.parse(raw)
    return validate(v) ? v : fallback
  } catch {
    return fallback
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    ls()?.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // quota exceeded / unavailable: ignore
  }
}
