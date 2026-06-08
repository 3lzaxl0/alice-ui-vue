import type { ComponentDoc } from '../../types'

export const themeColorPickerMeta: ComponentDoc = {
  name: 'AliceThemeColorPicker',
  description:
    'Componente interactivo para personalizar reactivamente el color primario de la aplicación con un menú emergente que incluye paletas preestablecidas y entrada hexadecimal manual.',
  category: 'Configuración',
  props: [
    { name: 'variant', type: "'sidebar' | 'button'", default: "'sidebar'", description: 'Variante de diseño del botón que abre el selector.' },
    { name: 'expanded', type: 'boolean', default: 'undefined', description: 'Controla si se muestra el texto descriptivo en la variante de barra lateral.' },
  ],
  demoOptions: [
    { key: 'variant', label: 'Variante', type: 'select', options: ['sidebar', 'button'], value: 'button' },
    { key: 'expanded', label: 'Expandido (Sidebar)', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.variant && opts.variant !== 'sidebar') attrs.push(`  variant="${opts.variant}"`)
    if (opts.expanded !== undefined) attrs.push(`  :expanded="${opts.expanded}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { AliceThemeColorPicker } from '@shared/alice-ui'
<\/script>

<template>
  <AliceThemeColorPicker${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Muestrario de Selector de Color de Tema',
      wrapInCard: true,
      items: [
        {
          label: 'Selector de Color de Tema',
          props: {},
        },
      ],
    },
  ],
}
