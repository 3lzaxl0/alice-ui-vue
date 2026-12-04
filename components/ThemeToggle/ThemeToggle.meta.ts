import type { ComponentDoc } from '../../types'

export const themeToggleMeta: ComponentDoc = {
  name: 'AliceThemeToggle',
  description:
    'Componente interactivo para conmutar de forma reactiva entre el Modo Oscuro, el Modo Claro y el del Sistema de la aplicación con múltiples variantes de visualización.',
  category: 'Configuración',
  props: [
    { name: 'variant', type: "'sidebar' | 'button' | 'minimal' | 'switch' | 'segmented'", default: "'sidebar'", description: 'Variante de diseño del conmutador.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamaño del conmutador (afecta el tamaño del texto, padding e íconos).' },
    { name: 'expanded', type: 'boolean', default: 'undefined', description: 'Controla si se muestra el texto descriptivo del tema. Si no se especifica, hereda el estado de expansión de la barra lateral.' },
    { name: 'iconOnly', type: 'boolean', default: 'false', description: 'Indica si se deben ocultar todas las etiquetas de texto mostrando únicamente los íconos (la variante minimal siempre muestra solo el ícono).' },
    { name: 'allowSystem', type: 'boolean', default: 'true', description: 'Habilita la sincronización del tema con el sistema operativo y el modo auto-detección.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el botón.' },
  ],
  demoOptions: [
    { key: 'variant', label: 'Variante', type: 'select', options: ['sidebar', 'button', 'minimal', 'switch', 'segmented'], value: 'segmented' },
    { key: 'size', label: 'Tamaño', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'expanded', label: 'Expandido (Sidebar)', type: 'boolean', value: true },
    { key: 'iconOnly', label: 'Solo Íconos', type: 'boolean', value: false },
    { key: 'allowSystem', label: 'Modo Sistema (3-Way)', type: 'boolean', value: true },
    { key: 'disabled', label: 'Deshabilitado', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.variant && opts.variant !== 'sidebar') attrs.push(`  variant="${opts.variant}"`)
    if (opts.size && opts.size !== 'md') attrs.push(`  size="${opts.size}"`)
    if (opts.expanded !== undefined) attrs.push(`  :expanded="${opts.expanded}"`)
    if (opts.iconOnly) attrs.push(`  icon-only`)
    if (opts.allowSystem) attrs.push(`  allow-system`)
    if (opts.disabled) attrs.push(`  disabled`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { AliceThemeToggle } from '@shared/alice-ui'
<\/script>

<template>
  <AliceThemeToggle${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Modos de Visualización del Conmutador',
      wrapInCard: true,
      items: [
        {
          label: 'Muestrario de Conmutadores',
          props: {},
        },
      ],
    },
  ],
}

