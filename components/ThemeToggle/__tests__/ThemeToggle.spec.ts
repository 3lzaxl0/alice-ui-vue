import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

vi.hoisted(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})

import AliceThemeToggle from '../ThemeToggle.vue'
import { useTheme } from '../../../composables/useTheme'

describe('AliceThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('displays the currently active theme label and icon across sidebar, button, and minimal variants', async () => {
    const { setTheme } = useTheme()
    setTheme('light')
    await nextTick()

    const sidebarWrapper = mount(AliceThemeToggle, {
      props: { variant: 'sidebar', expanded: true },
    })
    const buttonWrapper = mount(AliceThemeToggle, {
      props: { variant: 'button' },
    })
    const minimalWrapper = mount(AliceThemeToggle, {
      props: { variant: 'minimal' },
    })

    // In light mode: shows "Modo Claro" (not inverted "Modo Oscuro"), and minimal stays icon-only with descriptive title
    expect(sidebarWrapper.text()).toBe('Modo Claro')
    expect(buttonWrapper.text()).toBe('Modo Claro')
    expect(minimalWrapper.text()).toBe('')
    expect(minimalWrapper.attributes('title')).toContain('Modo Claro')
    expect(minimalWrapper.find('svg').classes()).toContain('text-amber-500')

    // Click button -> switches to dark mode -> shows "Modo Oscuro" + indigo Moon icon
    await buttonWrapper.trigger('click')
    await nextTick()

    expect(sidebarWrapper.text()).toBe('Modo Oscuro')
    expect(buttonWrapper.text()).toBe('Modo Oscuro')
    expect(minimalWrapper.attributes('title')).toContain('Modo Oscuro')
    expect(minimalWrapper.find('svg').classes()).toContain('text-indigo-500')

    // Click again -> switches to system mode -> shows "Modo Sistema" + blue Monitor icon
    await buttonWrapper.trigger('click')
    await nextTick()

    expect(sidebarWrapper.text()).toBe('Modo Sistema')
    expect(buttonWrapper.text()).toBe('Modo Sistema')
    expect(minimalWrapper.attributes('title')).toContain('Modo Sistema')
    expect(minimalWrapper.find('svg').classes()).toContain('text-blue-500')
  })
})
