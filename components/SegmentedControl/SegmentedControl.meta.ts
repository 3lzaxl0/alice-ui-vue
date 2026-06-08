import type { ComponentDoc } from '../../types'

export const segmentedControlMeta: ComponentDoc = {
  name: 'AliceSegmentedControl',
  description: 'Un control de navegación segmentado premium para cambiar entre vistas o modos de visualización. Ofrece transiciones fluidas, soporte de íconos en las pestañas y tamaños de escala ajustables.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string | number', default: 'undefined', description: 'Valor seleccionado del segmento (v-model para sincronización).' },
    { name: 'options', type: 'Option[]', default: '[]', description: 'Lista de segmentos/pestañas de tipo { label?: string, value: string | number, icon?: Component }.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con todas las opciones del control segmentado.' },
    { name: 'expanded', type: 'boolean', default: 'false', description: 'Si es true, el contenedor del control ocupará el 100% de la anchura disponible.' },
    { name: 'size', type: '"sm" | "md" | "lg"', default: '"md"', description: 'Tamaño de visualización del control segmentado.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'Selected Value', type: 'select', options: ['details', 'activity', 'settings'], value: 'details' },
    { key: 'size', label: 'Tamaño', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'expanded', label: 'Full Width (Expanded)', type: 'boolean', value: false },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    v-model="activeTab"`)
    attrs.push('    :options="tabs"')
    if (opts.disabled) attrs.push('    :disabled="true"')
    if (opts.expanded) attrs.push('    :expanded="true"')
    if (opts.size && opts.size !== 'md') attrs.push(`    size="${opts.size}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSegmentedControl } from '@shared/alice-ui'

const activeTab = ref('${opts.modelValue || 'details'}')
const tabs = [
  { label: 'Detalles', value: 'details' },
  { label: 'Actividad', value: 'activity' },
  { label: 'Configuración', value: 'settings' }
]
</script>

<template>
  <AliceSegmentedControl${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Visuales & Tamaños',
      wrapInCard: true,
      items: [
        { 
          label: 'Tamaño Pequeño (sm)', 
          props: { 
            modelValue: 'details', 
            size: 'sm', 
            options: [
              { label: 'Detalles', value: 'details' }, 
              { label: 'Actividad', value: 'activity' }, 
              { label: 'Ajustes', value: 'settings' }
            ] 
          } 
        },
        { 
          label: 'Tamaño Mediano (md)', 
          props: { 
            modelValue: 'details', 
            size: 'md', 
            options: [
              { label: 'Detalles', value: 'details' }, 
              { label: 'Actividad', value: 'activity' }, 
              { label: 'Ajustes', value: 'settings' }
            ] 
          } 
        },
        { 
          label: 'Tamaño Grande (lg)', 
          props: { 
            modelValue: 'details', 
            size: 'lg', 
            options: [
              { label: 'Detalles', value: 'details' }, 
              { label: 'Actividad', value: 'activity' }, 
              { label: 'Ajustes', value: 'settings' }
            ] 
          } 
        },
      ],
    },
    {
      title: 'Layout & Comportamiento',
      wrapInCard: true,
      items: [
        { 
          label: 'Expandido a Ancho Completo (Expanded)', 
          props: { 
            modelValue: 'details', 
            expanded: true, 
            options: [
              { label: 'Detalles', value: 'details' }, 
              { label: 'Actividad', value: 'activity' }, 
              { label: 'Ajustes', value: 'settings' }
            ] 
          } 
        },
        { 
          label: 'Control Deshabilitado', 
          props: { 
            modelValue: 'activity', 
            disabled: true, 
            options: [
              { label: 'Detalles', value: 'details' }, 
              { label: 'Actividad', value: 'activity' }, 
              { label: 'Ajustes', value: 'settings' }
            ] 
          } 
        },
      ],
    },
  ],
}

