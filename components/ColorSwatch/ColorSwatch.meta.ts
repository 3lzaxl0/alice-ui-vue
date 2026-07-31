import type { ComponentDoc } from '../../types'

export const colorSwatchMeta: ComponentDoc = {
  name: 'AliceColorSwatch',
  description: 'Muestra de color interactiva disponible en formato pill (etiqueta con muestra) o circle (circulo de color con icono de verificación).',
  category: 'Acción',
  props: [
    { name: 'name', type: 'string', default: "''", description: 'Nombre descriptivo del color.' },
    { name: 'hex', type: 'string', default: "''", description: 'Código hexadecimal del color (ej: "#3B82F6").' },
    { name: 'mode', type: 'pill | circle', default: "'pill'", description: 'Modo visual del swatch.' },
    { name: 'showLabel', type: 'boolean', default: 'true', description: 'Si debe mostrar la etiqueta de texto en modo pill.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Indica si el color está seleccionado.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción.' },
  ],
  demoOptions: [
    { key: 'name', label: 'Nombre Color (name)', type: 'text', value: 'Azul Real' },
    { key: 'hex', label: 'Hexadecimal (hex)', type: 'text', value: '#2563EB' },
    { key: 'mode', label: 'Modo Visual (mode)', type: 'select', options: ['pill', 'circle'], value: 'pill' },
    { key: 'showLabel', label: 'Mostrar Etiqueta (showLabel)', type: 'boolean', value: true },
    { key: 'active', label: 'Active', type: 'boolean', value: false },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = [
      `    name="${opts.name || 'Azul Real'}"`,
      `    hex="${opts.hex || '#2563EB'}"`
    ]
    if (opts.mode !== 'pill') attrs.push(`    mode="${opts.mode}"`)
    if (opts.showLabel === false) attrs.push('    :show-label="false"')
    if (opts.active === true) attrs.push('    :active="true"')
    if (opts.disabled === true) attrs.push('    :disabled="true"')

    return `<script setup lang="ts">
import { AliceColorSwatch } from '@shared/alice-ui'
</script>

<template>
  <AliceColorSwatch
${attrs.join('\n')}
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Modo Pill (pill)',
      wrapInCard: false,
      items: [
        { label: 'Standard', props: { mode: 'pill', name: 'Azul', hex: '#2563EB', active: false } },
        { label: 'Activo', props: { mode: 'pill', name: 'Esmeralda', hex: '#10B981', active: true } },
        { label: 'Sin Texto', props: { mode: 'pill', name: 'Púrpura', hex: '#8B5CF6', showLabel: false } },
      ],
    },
    {
      title: 'Modo Círculo (circle)',
      wrapInCard: false,
      items: [
        { label: 'Inactivo', props: { mode: 'circle', name: 'Rojo', hex: '#EF4444', active: false } },
        { label: 'Activo (Check)', props: { mode: 'circle', name: 'Azul', hex: '#3B82F6', active: true } },
        { label: 'Color Claro Activo', props: { mode: 'circle', name: 'Blanco', hex: '#FFFFFF', active: true } },
      ],
    },
    {
      title: 'Estado Deshabilitado',
      wrapInCard: false,
      items: [
        { label: 'Disabled Pill', props: { mode: 'pill', name: 'Gris', hex: '#6B7280', disabled: true } },
        { label: 'Disabled Circle', props: { mode: 'circle', name: 'Gris', hex: '#6B7280', disabled: true } },
      ],
    },
  ],
}
