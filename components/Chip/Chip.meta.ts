import type { ComponentDoc } from '../../types'

export const chipMeta: ComponentDoc = {
  name: 'AliceChip',
  description: 'Componente interactivo compacto utilizado para filtros, selección múltiple o etiquetas reactivas.',
  category: 'Visualización',
  props: [
    { name: 'label', type: 'string', default: "''", description: 'Texto o etiqueta a mostrar en el chip.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Estado seleccionado/activo del chip.' },
    { name: 'size', type: 'sm | md | lg', default: "'md'", description: 'Tamaño físico del chip.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción del chip.' },
  ],
  demoOptions: [
    { key: 'slotContent', label: 'Texto del Chip', type: 'text', value: 'Categoría Filtro' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'active', label: 'Active', type: 'boolean', value: false },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.size !== 'md') attrs.push(`    size="${opts.size}"`)
    if (opts.active === true) attrs.push('    :active="true"')
    if (opts.disabled === true) attrs.push('    :disabled="true"')

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { AliceChip } from '@shared/alice-ui'
</script>

<template>
  <AliceChip${attrsStr}>
    ${opts.slotContent ?? 'Categoría Filtro'}
  </AliceChip>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de Selección (active)',
      wrapInCard: false,
      items: [
        { label: 'Inactivo', props: { active: false, label: 'Inactivo' } },
        { label: 'Activo', props: { active: true, label: 'Activo' } },
      ],
    },
    {
      title: 'Tamaños Físicos (size)',
      wrapInCard: false,
      items: [
        { label: 'Small (sm)', props: { size: 'sm', label: 'Pequeño' } },
        { label: 'Medium (md)', props: { size: 'md', label: 'Mediano' } },
        { label: 'Large (lg)', props: { size: 'lg', label: 'Grande' } },
      ],
    },
    {
      title: 'Estado Deshabilitado',
      wrapInCard: false,
      items: [
        { label: 'Disabled', props: { disabled: true, label: 'Deshabilitado' } },
      ],
    },
  ],
}
