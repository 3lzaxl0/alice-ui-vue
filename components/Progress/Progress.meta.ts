import type { ComponentDoc } from '../../types'

export const progressMeta: ComponentDoc = {
  name: 'AliceProgress',
  description:
    'Barra de progreso premium para retroalimentar el avance de tareas, descargas, o flujos de carga asíncronos. Soporta múltiples variantes de color HSL, tamaños de grosor, estados indeterminados y micro-animaciones de brillo dinámicas.',
  category: 'Feedback',
  props: [
    { name: 'value', type: 'number', default: '0', description: 'El valor actual del progreso.' },
    { name: 'max', type: 'number', default: '100', description: 'El valor máximo del rango de progreso.' },
    { name: 'label', type: 'string', default: "''", description: 'Texto explicativo o etiqueta a mostrar al lado de la barra.' },
    { name: 'showPercentage', type: 'boolean', default: 'false', description: 'Muestra el porcentaje numérico en formato monoespaciado.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Grosor físico de la barra de progreso.' },
    { name: 'variant', type: "'primary' | 'success' | 'warning' | 'error' | 'info'", default: "'primary'", description: 'Variante de color de la barra correspondiente al sistema de diseño.' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Establece la barra en estado indeterminado (animación continua de carga sin valor fijo).' },
    { name: 'animated', type: 'boolean', default: 'true', description: 'Activa una micro-animación de brillo/destello fluido sobre la barra cargada.' },
  ],
  demoOptions: [
    { key: 'value', label: 'Progreso', type: 'text', value: 45 },
    { key: 'max', label: 'Valor Máximo', type: 'text', value: 100 },
    { key: 'label', label: 'Etiqueta', type: 'text', value: 'Sincronizando archivos...' },
    { key: 'showPercentage', label: 'Ver Porcentaje', type: 'boolean', value: true },
    { key: 'size', label: 'Grosor', type: 'select', options: ['xs', 'sm', 'md', 'lg'], value: 'md' },
    { key: 'variant', label: 'Color', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info'], value: 'primary' },
    { key: 'indeterminate', label: 'Indeterminado', type: 'boolean', value: false },
    { key: 'animated', label: 'Animación Brillo', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (!opts.indeterminate) {
      attrs.push(`  :value="${opts.value ?? 0}"`)
      if (opts.max !== undefined && opts.max !== 100) attrs.push(`  :max="${opts.max}"`)
    }
    if (opts.label) attrs.push(`  label="${opts.label}"`)
    if (opts.showPercentage) attrs.push(`  show-percentage`)
    if (opts.size && opts.size !== 'md') attrs.push(`  size="${opts.size}"`)
    if (opts.variant && opts.variant !== 'primary') attrs.push(`  variant="${opts.variant}"`)
    if (opts.indeterminate) attrs.push(`  indeterminate`)
    if (!opts.animated) attrs.push(`  :animated="false"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { AliceProgress } from '@shared/alice-ui'
<\/script>

<template>
  <AliceProgress${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes y Tamaños de Progreso',
      wrapInCard: true,
      items: [
        {
          label: 'Muestrario de Progresos',
          props: {},
        },
      ],
    },
  ],
}
