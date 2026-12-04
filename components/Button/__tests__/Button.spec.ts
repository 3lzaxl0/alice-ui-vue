import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { Save } from 'lucide-vue-next'
import AliceButton from '../Button.vue'

describe('AliceButton size scale', () => {
  it('matches AliceInput height token in default md size and scales cleanly across sm, lg, and xl', () => {
    const smBtn = mount(AliceButton, { props: { size: 'sm', icon: Save }, slots: { default: 'Pequeño' } })
    const mdBtn = mount(AliceButton, { props: { icon: Save, expanded: true }, slots: { default: 'Normal' } })
    const lgBtn = mount(AliceButton, { props: { size: 'lg', icon: Save }, slots: { default: 'Grande' } })
    const xlBtn = mount(AliceButton, { props: { size: 'xl', icon: Save }, slots: { default: 'Extra Grande' } })

    expect(smBtn.classes()).toContain('h-8')
    expect(smBtn.classes()).toContain('text-xs')

    // Default md matches AliceInput's h-alice-input-height (42px) + text-sm, and expanded sets w-full without h-full
    expect(mdBtn.classes()).toContain('h-alice-input-height')
    expect(mdBtn.classes()).toContain('text-sm')
    expect(mdBtn.classes()).toContain('w-full')
    expect(mdBtn.classes()).not.toContain('h-full')

    // lg preserves previous md (48px / px-6 py-3 text-base)
    expect(lgBtn.classes()).toContain('h-12')
    expect(lgBtn.classes()).toContain('text-base')

    // xl preserves previous lg (56px / px-8 py-4 text-lg)
    expect(xlBtn.classes()).toContain('h-14')
    expect(xlBtn.classes()).toContain('text-lg')
  })
})
