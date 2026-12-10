import { ref, computed } from 'vue'
import { injectThemeScale } from '../utils/theme'
import { aliceStorage } from '../utils/storage'

const THEME_STORAGE_KEY = 'alice-theme'
const PRIMARY_COLOR_STORAGE_KEY = 'alice-primary-color'
const DEFAULT_PRIMARY_COLOR = '#3b82f6'

export type ThemeMode = 'light' | 'dark' | 'system'

function isValidThemeMode(val: string | null): val is ThemeMode {
  return val === 'light' || val === 'dark' || val === 'system'
}

function readStoredTheme(): ThemeMode {
  const raw = aliceStorage.getRaw(THEME_STORAGE_KEY)
  return isValidThemeMode(raw) ? raw : 'system'
}

function readStoredPrimaryColor(): string {
  return aliceStorage.getRaw(PRIMARY_COLOR_STORAGE_KEY) || DEFAULT_PRIMARY_COLOR
}

// Helper to determine if media query is dark
const getSystemDark = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

// Shared state
const theme = ref<ThemeMode>(readStoredTheme())
const primaryColor = ref(readStoredPrimaryColor())
const systemIsDark = ref(getSystemDark())

const isDark = computed(() => {
  if (theme.value === 'system') {
    return systemIsDark.value
  }
  return theme.value === 'dark'
})

function applyThemeClass(dark: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.add('theme-transitioning')
  if (dark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove('theme-transitioning')
    })
  })
}

// Watch OS theme change & cross-tab storage updates
if (typeof window !== 'undefined') {
  if (typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      systemIsDark.value = e.matches
      if (theme.value === 'system') {
        applyThemeClass(e.matches)
      }
    })
  }

  aliceStorage.subscribe(THEME_STORAGE_KEY, (newValue) => {
    const nextTheme: ThemeMode = isValidThemeMode(newValue) ? newValue : 'system'
    if (theme.value !== nextTheme) {
      theme.value = nextTheme
      applyThemeClass(isDark.value)
    }
  })

  aliceStorage.subscribe(PRIMARY_COLOR_STORAGE_KEY, (newValue) => {
    const nextColor = newValue || DEFAULT_PRIMARY_COLOR
    if (primaryColor.value !== nextColor) {
      primaryColor.value = nextColor
      injectThemeScale('primary', nextColor)
    }
  })
}

/**
 * Alice UI Theme Composable
 * Centralizes theme (light/dark/system) and semantic color customization logic.
 */
export function useTheme() {
  /**
   * Sets the theme explicitly.
   */
  function setTheme(newTheme: ThemeMode) {
    theme.value = newTheme
    aliceStorage.setRaw(THEME_STORAGE_KEY, newTheme)
    applyThemeClass(isDark.value)
  }

  /**
   * Toggles between themes with transition lock.
   */
  function toggleTheme(allowSystem = false) {
    if (allowSystem) {
      if (theme.value === 'light') {
        setTheme('dark')
      } else if (theme.value === 'dark') {
        setTheme('system')
      } else {
        setTheme('light')
      }
    } else {
      if (isDark.value) {
        setTheme('light')
      } else {
        setTheme('dark')
      }
    }
  }

  /**
   * Updates the primary semantic color globally.
   */
  function setPrimaryColor(hex: string) {
    primaryColor.value = hex
    aliceStorage.setRaw(PRIMARY_COLOR_STORAGE_KEY, hex)
    injectThemeScale('primary', hex)
  }

  /**
   * Resets the primary color to system default.
   */
  function resetPrimaryColor() {
    setPrimaryColor(DEFAULT_PRIMARY_COLOR)
  }

  /**
   * Initializes theme and colors from storage (re-reading in case storage namespace changed).
   */
  function initTheme() {
    theme.value = readStoredTheme()
    primaryColor.value = readStoredPrimaryColor()
    applyThemeClass(isDark.value)
    injectThemeScale('primary', primaryColor.value)
  }

  return {
    theme,
    isDark,
    primaryColor,
    setTheme,
    toggleTheme,
    setPrimaryColor,
    resetPrimaryColor,
    initTheme,
  }
}
