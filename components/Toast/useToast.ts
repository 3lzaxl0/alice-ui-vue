import { ref } from 'vue'

export type ToastType = 'success' | 'date' | 'error' | 'warning' | 'info' | 'neutral'

export interface Toast {
  id: string
  title?: string
  message: string
  type: ToastType
  duration?: number
  paused?: boolean
}

interface ToastTimer {
  timeoutId: ReturnType<typeof setTimeout> | null
  remaining: number
  startedAt: number
}

// Global state for toasts
const toasts = ref<Toast[]>([])
const timers = new Map<string, ToastTimer>()

function clearTimer(id: string) {
  const timer = timers.get(id)
  if (timer?.timeoutId) {
    clearTimeout(timer.timeoutId)
  }
  timers.delete(id)
}

function startTimer(id: string, ms: number) {
  const timeoutId = setTimeout(() => {
    removeAliceToast(id)
  }, ms)
  timers.set(id, {
    timeoutId,
    remaining: ms,
    startedAt: Date.now(),
  })
}

export function addAliceToast(toast: Omit<Toast, 'id' | 'paused'>) {
  const id = crypto.randomUUID()
  const duration = toast.duration ?? 5000 // default 5s

  const newToast: Toast = { ...toast, id, duration, paused: false }
  toasts.value.push(newToast)

  if (duration > 0) {
    startTimer(id, duration)
  }
}

export function pauseAliceToast(id: string) {
  const toast = toasts.value.find((t) => t.id === id)
  const timer = timers.get(id)
  if (!toast || !timer || toast.paused) return

  if (timer.timeoutId) {
    clearTimeout(timer.timeoutId)
    timer.timeoutId = null
  }
  const elapsed = Date.now() - timer.startedAt
  timer.remaining = Math.max(0, timer.remaining - elapsed)
  toast.paused = true
}

export function resumeAliceToast(id: string) {
  const toast = toasts.value.find((t) => t.id === id)
  const timer = timers.get(id)
  if (!toast || !timer || !toast.paused) return

  toast.paused = false
  if (timer.remaining <= 0) {
    removeAliceToast(id)
    return
  }
  startTimer(id, timer.remaining)
}

export function removeAliceToast(id: string) {
  clearTimer(id)
  const index = toasts.value.findIndex((t) => t.id === id)
  if (index !== -1) {
    toasts.value.splice(index, 1)
  }
}

export function useToast() {
  return {
    toasts,
    add: addAliceToast,
    remove: removeAliceToast,
    pause: pauseAliceToast,
    resume: resumeAliceToast,
  }
}
