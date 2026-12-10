export interface AliceStorageOptions {
  /**
   * Optional application namespace to isolate preferences when multiple apps
   * share the same origin (e.g. "portal_pd_fab" -> "portal_pd_fab:alice-theme").
   * When omitted or empty, uses the legacy "alice-" prefix for backward compatibility.
   */
  namespace?: string
}

type StorageSubscriber = (newValue: string | null) => void

const DEFAULT_PREFIX = 'alice'

let currentNamespace = ''
const memoryFallback = new Map<string, string>()
const subscribers = new Map<string, Set<StorageSubscriber>>()
let windowListenerAttached = false

function buildFullKey(shortKey: string): string {
  const baseKey = shortKey.startsWith(`${DEFAULT_PREFIX}-`) || shortKey.startsWith(`${DEFAULT_PREFIX}:`)
    ? shortKey
    : `${DEFAULT_PREFIX}-${shortKey}`

  return currentNamespace ? `${currentNamespace}:${baseKey}` : baseKey
}

function getNativeStorage(): Storage | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage ?? null
  } catch {
    return null
  }
}

function ensureWindowStorageListener(): void {
  if (windowListenerAttached || typeof window === 'undefined') return
  windowListenerAttached = true

  window.addEventListener('storage', (event: StorageEvent) => {
    if (!event.key) return

    for (const [shortKey, callbacks] of subscribers.entries()) {
      if (buildFullKey(shortKey) === event.key) {
        for (const cb of callbacks) {
          cb(event.newValue)
        }
      }
    }
  })
}

export const aliceStorage = {
  /**
   * Resolves the effective storage key including prefix and optional app namespace.
   */
  resolveKey(shortKey: string): string {
    return buildFullKey(shortKey)
  },

  getNamespace(): string {
    return currentNamespace
  },

  getRaw(shortKey: string): string | null {
    const fullKey = buildFullKey(shortKey)
    const storage = getNativeStorage()
    if (storage) {
      try {
        const val = storage.getItem(fullKey)
        if (val !== null) return val
      } catch {
        // Fallback to in-memory map when storage access is blocked
      }
    }
    return memoryFallback.get(fullKey) ?? null
  },

  setRaw(shortKey: string, value: string): void {
    const fullKey = buildFullKey(shortKey)
    memoryFallback.set(fullKey, value)

    const storage = getNativeStorage()
    if (!storage) return
    try {
      storage.setItem(fullKey, value)
    } catch {
      // QuotaExceededError or SecurityError — value remains available in memoryFallback
    }
  },

  remove(shortKey: string): void {
    const fullKey = buildFullKey(shortKey)
    memoryFallback.delete(fullKey)

    const storage = getNativeStorage()
    if (!storage) return
    try {
      storage.removeItem(fullKey)
    } catch {
      // Ignore storage access errors
    }
  },

  getJSON<T>(shortKey: string, fallback: T): T {
    const raw = this.getRaw(shortKey)
    if (!raw) return fallback
    try {
      return JSON.parse(raw) as T
    } catch {
      return fallback
    }
  },

  setJSON<T>(shortKey: string, value: T): void {
    try {
      this.setRaw(shortKey, JSON.stringify(value))
    } catch {
      // Ignore circular structure errors
    }
  },

  /**
   * Subscribes to cross-tab `storage` updates for a given Alice UI key.
   * Returns an unsubscribe function.
   */
  subscribe(shortKey: string, callback: StorageSubscriber): () => void {
    ensureWindowStorageListener()
    let set = subscribers.get(shortKey)
    if (!set) {
      set = new Set()
      subscribers.set(shortKey, set)
    }
    set.add(callback)

    return () => {
      set?.delete(callback)
      if (set && set.size === 0) {
        subscribers.delete(shortKey)
      }
    }
  },
}

export function configureAliceStorage(options: AliceStorageOptions): void {
  currentNamespace = (options.namespace ?? '').trim()
}
