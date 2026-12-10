import { describe, it, expect, beforeEach, vi } from 'vitest'
import { aliceStorage, configureAliceStorage } from '../storage'

describe('aliceStorage centralized persistence service', () => {
  beforeEach(() => {
    localStorage.clear()
    configureAliceStorage({ namespace: '' })
  })

  it('preserves legacy alice-* keys by default and isolates keys when namespace is configured', () => {
    aliceStorage.setRaw('theme', 'dark')
    expect(localStorage.getItem('alice-theme')).toBe('dark')
    expect(aliceStorage.getRaw('alice-theme')).toBe('dark')

    configureAliceStorage({ namespace: 'portal_pd_fab' })
    aliceStorage.setJSON('table-state-tachos', { v: 2, columnWidths: { hora: '64px' } })

    expect(localStorage.getItem('portal_pd_fab:alice-table-state-tachos')).toContain('"v":2')
    expect(aliceStorage.getJSON('table-state-tachos', null)).toEqual({
      v: 2,
      columnWidths: { hora: '64px' },
    })
  })

  it('notifies cross-tab subscribers when matching storage events fire', () => {
    const callback = vi.fn()
    const unsubscribe = aliceStorage.subscribe('alice-theme', callback)

    window.dispatchEvent(
      new StorageEvent('storage', {
        key: 'alice-theme',
        newValue: 'light',
      }),
    )

    expect(callback).toHaveBeenCalledWith('light')
    unsubscribe()
  })
})
