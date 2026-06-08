import { ref, computed } from 'vue'
import { injectThemeScale } from '../utils/theme'

const THEME_STORAGE_KEY = 'alice-theme'
const PRIMARY_COLOR_STORAGE_KEY = 'alice-primary-color'
const DEFAULT_PRIMARY_COLOR = '#3b82f6'

export type ThemeMode = 'light' | 'dark' | 'system'

// Helper to determine if media query is dark
const getSystemDark = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

// Shared state
const theme = ref<ThemeMode>((localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode) || 'system')
const primaryColor = ref(localStorage.getItem(PRIMARY_COLOR_STORAGE_KEY) || DEFAULT_PRIMARY_COLOR)
const systemIsDark = ref(getSystemDark())

// Watch system theme change
if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    systemIsDark.value = e.matches
    if (theme.value === 'system') {
      applyThemeClass(e.matches)
    }
  })
}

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
    localStorage.setItem(THEME_STORAGE_KEY, newTheme)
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
    localStorage.setItem(PRIMARY_COLOR_STORAGE_KEY, hex)
    injectThemeScale('primary', hex)
  }

  /**
   * Resets the primary color to system default.
   */
  function resetPrimaryColor() {
    setPrimaryColor(DEFAULT_PRIMARY_COLOR)
  }

  /**
   * Initializes theme and colors from localStorage or defaults.
   */
  function initTheme() {
    applyThemeClass(isDark.value)
    // Always inject the primary color on init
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

