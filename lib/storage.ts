const KEYS = {
  compatibility: 'mungmung-compatibility',
  owner: 'mungmung-owner',
  daily: 'mungmung-daily',
} as const

export function saveSession<T>(key: keyof typeof KEYS, data: T): void {
  if (typeof window === 'undefined') return
  sessionStorage.setItem(KEYS[key], JSON.stringify(data))
}

export function loadSession<T>(key: keyof typeof KEYS): T | null {
  if (typeof window === 'undefined') return null
  const raw = sessionStorage.getItem(KEYS[key])
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}
